create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$'),
  created_at timestamptz not null default now()
);
create table public.organization_memberships (
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner', 'admin', 'member', 'viewer')),
  created_at timestamptz not null default now(),
  primary key (organization_id, user_id)
);
create index memberships_user on public.organization_memberships(user_id);
create table public.organization_invitations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  email text not null check (char_length(email) between 3 and 254 and email = lower(trim(email))),
  role text not null check (role in ('owner', 'admin', 'member', 'viewer')),
  token_hash text not null unique check (token_hash ~ '^[a-f0-9]{64}$'),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '7 days',
  accepted_at timestamptz,
  revoked_at timestamptz
);
create index invitations_organization on public.organization_invitations(organization_id);
create table public.organization_audit_events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  subject_id uuid,
  details jsonb not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.organizations enable row level security;
alter table public.organization_memberships enable row level security;
alter table public.organization_invitations enable row level security;
alter table public.organization_audit_events enable row level security;
revoke all on public.organizations, public.organization_memberships,
  public.organization_invitations, public.organization_audit_events from anon, authenticated;
grant select on public.organizations, public.organization_memberships, public.organization_audit_events to authenticated;

create function public.organization_role(p_organization_id uuid) returns text
language sql stable security definer set search_path = '' as $$
  select role from public.organization_memberships
  where organization_id = p_organization_id and user_id = (select auth.uid());
$$;
revoke all on function public.organization_role(uuid) from public, anon;
grant execute on function public.organization_role(uuid) to authenticated, service_role;
create policy "Read joined organizations" on public.organizations for select to authenticated
  using (public.organization_role(id) is not null);
create policy "Read own memberships" on public.organization_memberships for select to authenticated
  using (user_id = (select auth.uid()));
create policy "Read organization audit" on public.organization_audit_events for select to authenticated
  using (public.organization_role(organization_id) in ('owner', 'admin'));

-- Existing CRM owners become owners of private organizations without moving their data between customers.
insert into public.organizations(id, name, slug)
select owner_id, 'Personal workspace', 'workspace-' || replace(owner_id::text, '-', '')
from (
  select owner_id from public.leads union select owner_id from public.social_connections
  union select owner_id from public.lead_keys union select owner_id from public.account_preferences
) owners;
insert into public.organization_memberships(organization_id, user_id, role)
select id, id, 'owner' from public.organizations;
alter table public.leads add column organization_id uuid references public.organizations(id) on delete cascade;
alter table public.social_connections add column organization_id uuid references public.organizations(id) on delete cascade;
alter table public.lead_keys add column organization_id uuid references public.organizations(id) on delete cascade;
update public.leads set organization_id = owner_id;
update public.social_connections set organization_id = owner_id;
update public.lead_keys set organization_id = owner_id;
alter table public.leads alter column organization_id set not null;
alter table public.social_connections alter column organization_id set not null;
alter table public.lead_keys alter column organization_id set not null;
alter table public.leads drop constraint leads_owner_id_platform_external_id_key;
alter table public.leads add unique (organization_id, platform, external_id);
alter table public.social_connections drop constraint social_connections_owner_id_provider_key;
alter table public.social_connections add unique (organization_id, provider);
create index leads_organization_created on public.leads(organization_id, created_at desc);
create index connections_organization on public.social_connections(organization_id);
create index keys_organization on public.lead_keys(organization_id);
grant select (organization_id) on public.lead_keys to authenticated;

drop policy "Read own leads" on public.leads;
drop policy "Create own leads" on public.leads;
drop policy "Update own leads" on public.leads;
drop policy "Delete own leads" on public.leads;
drop policy "Read own connections" on public.social_connections;
drop policy "Read own key metadata" on public.lead_keys;
create policy "Read organization leads" on public.leads for select to authenticated
  using (public.organization_role(organization_id) is not null);
create policy "Create organization leads" on public.leads for insert to authenticated
  with check (public.organization_role(organization_id) in ('owner','admin','member') and owner_id = (select auth.uid()));
create policy "Update organization leads" on public.leads for update to authenticated
  using (public.organization_role(organization_id) in ('owner','admin','member'))
  with check (public.organization_role(organization_id) in ('owner','admin','member'));
create policy "Delete organization leads" on public.leads for delete to authenticated
  using (public.organization_role(organization_id) in ('owner','admin','member'));
create policy "Read organization connections" on public.social_connections for select to authenticated
  using (public.organization_role(organization_id) in ('owner','admin'));
create policy "Read organization key metadata" on public.lead_keys for select to authenticated
  using (public.organization_role(organization_id) in ('owner','admin'));

create function public.keep_tenant_identity() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.organization_id <> old.organization_id or new.owner_id <> old.owner_id then
    raise exception 'Record organization and creator cannot be changed.';
  end if;
  return new;
end;
$$;
create trigger lead_tenant_identity before update on public.leads
for each row execute function public.keep_tenant_identity();
create trigger connection_tenant_identity before update on public.social_connections
for each row execute function public.keep_tenant_identity();
create trigger key_tenant_identity before update on public.lead_keys
for each row execute function public.keep_tenant_identity();

create or replace function public.limit_lead_keys() returns trigger
language plpgsql set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext(new.organization_id::text));
  if (select count(*) from public.lead_keys where organization_id = new.organization_id) >= 5 then
    raise exception 'Revoke an existing key before creating another (maximum 5).';
  end if;
  return new;
end;
$$;

create function public.lookup_organization(p_slug text)
returns table(id uuid, name text, slug text)
language sql stable security definer set search_path = '' as $$
  select id, name, slug from public.organizations where slug = p_slug;
$$;
revoke all on function public.lookup_organization(text) from public;
grant execute on function public.lookup_organization(text) to anon, authenticated, service_role;

create function public.provision_organization(p_name text, p_slug text, p_email text, p_token_hash text, p_actor uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare org uuid;
begin
  insert into public.organizations(name, slug) values (p_name, p_slug) returning id into org;
  insert into public.organization_invitations(organization_id,email,role,token_hash,created_by)
  values (org,lower(trim(p_email)),'owner',p_token_hash,p_actor);
  insert into public.organization_audit_events(organization_id,actor_id,action)
  values (org,p_actor,'organization.provisioned');
  return org;
end;
$$;
revoke all on function public.provision_organization(text,text,text,text,uuid) from public, anon, authenticated;
grant execute on function public.provision_organization(text,text,text,text,uuid) to service_role;

create function public.renew_initial_owner_invite(p_organization_id uuid, p_email text, p_token_hash text, p_actor uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext(p_organization_id::text));
  if exists (select 1 from public.organization_memberships where organization_id=p_organization_id and role='owner') then
    raise exception 'An owner already exists. Use organization user management.';
  end if;
  update public.organization_invitations set revoked_at=now()
    where organization_id=p_organization_id and role='owner' and accepted_at is null and revoked_at is null;
  insert into public.organization_invitations(organization_id,email,role,token_hash,created_by)
    values(p_organization_id,lower(trim(p_email)),'owner',p_token_hash,p_actor);
  insert into public.organization_audit_events(organization_id,actor_id,action)
    values(p_organization_id,p_actor,'organization.owner_invitation_renewed');
end;
$$;
revoke all on function public.renew_initial_owner_invite(uuid,text,text,uuid) from public,anon,authenticated;
grant execute on function public.renew_initial_owner_invite(uuid,text,text,uuid) to service_role;

create function public.list_organization_members(p_organization_id uuid)
returns table(user_id uuid, email text, role text, created_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  if public.organization_role(p_organization_id) not in ('owner','admin') or public.organization_role(p_organization_id) is null then
    raise exception 'Organization administrator access is required.';
  end if;
  return query select m.user_id, u.email::text, m.role, m.created_at
    from public.organization_memberships m join auth.users u on u.id=m.user_id
    where m.organization_id=p_organization_id order by m.created_at, m.user_id;
end;
$$;
create function public.list_organization_invitations(p_organization_id uuid)
returns table(id uuid, email text, role text, expires_at timestamptz, accepted_at timestamptz, revoked_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  if coalesce(public.organization_role(p_organization_id), '') not in ('owner','admin') then
    raise exception 'Organization administrator access is required.';
  end if;
  return query select i.id,i.email,i.role,i.expires_at,i.accepted_at,i.revoked_at
    from public.organization_invitations i where i.organization_id=p_organization_id order by i.created_at desc;
end;
$$;
create function public.create_organization_invite(p_organization_id uuid, p_email text, p_role text, p_token_hash text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare actor_role text; invitation uuid;
begin
  perform pg_advisory_xact_lock(hashtext(p_organization_id::text));
  actor_role := public.organization_role(p_organization_id);
  if coalesce(actor_role,'') not in ('owner','admin') or (p_role='owner' and actor_role<>'owner') then
    raise exception 'You cannot invite users with this role.';
  end if;
  if exists (select 1 from public.organization_memberships m join auth.users u on u.id=m.user_id
    where m.organization_id=p_organization_id and lower(u.email)=lower(trim(p_email))) then
    raise exception 'This user already belongs to the organization.';
  end if;
  if actor_role <> 'owner' and exists (select 1 from public.organization_invitations
    where organization_id=p_organization_id and email=lower(trim(p_email)) and role='owner'
    and accepted_at is null and revoked_at is null and expires_at>now()) then
    raise exception 'Only an owner can replace an owner invitation.';
  end if;
  update public.organization_invitations set revoked_at=now()
    where organization_id=p_organization_id and email=lower(trim(p_email)) and accepted_at is null and revoked_at is null;
  insert into public.organization_invitations(organization_id,email,role,token_hash,created_by)
    values(p_organization_id,lower(trim(p_email)),p_role,p_token_hash,auth.uid()) returning id into invitation;
  insert into public.organization_audit_events(organization_id,actor_id,action,subject_id,details)
    values(p_organization_id,auth.uid(),'invitation.created',invitation,jsonb_build_object('role',p_role));
  return invitation;
end;
$$;
create function public.revoke_organization_invite(p_organization_id uuid, p_invitation_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare invitation public.organization_invitations; actor_role text;
begin
  perform pg_advisory_xact_lock(hashtext(p_organization_id::text));
  actor_role := public.organization_role(p_organization_id);
  select * into invitation from public.organization_invitations
    where id=p_invitation_id and organization_id=p_organization_id for update;
  if invitation.id is null or coalesce(actor_role,'') not in ('owner','admin')
    or (invitation.role='owner' and actor_role<>'owner') then
    raise exception 'This invitation is unavailable or cannot be revoked by your role.';
  end if;
  update public.organization_invitations set revoked_at=now() where id=invitation.id and accepted_at is null;
  insert into public.organization_audit_events(organization_id,actor_id,action,subject_id)
    values(p_organization_id,auth.uid(),'invitation.revoked',invitation.id);
end;
$$;
create function public.accept_organization_invite(p_token_hash text)
returns text language plpgsql security definer set search_path = '' as $$
declare invitation public.organization_invitations; account_email text; confirmed timestamptz; org_slug text;
begin
  select email,email_confirmed_at into account_email,confirmed from auth.users where id=auth.uid();
  if confirmed is null then raise exception 'Verify your email address before accepting an invitation.'; end if;
  -- Match the organization lock order used by revocation before locking the invitation.
  select * into invitation from public.organization_invitations where token_hash=p_token_hash;
  if invitation.id is null then raise exception 'The invitation is invalid or unavailable.'; end if;
  perform pg_advisory_xact_lock(hashtext(invitation.organization_id::text));
  select * into invitation from public.organization_invitations where token_hash=p_token_hash for update;
  if invitation.accepted_at is not null or invitation.revoked_at is not null or invitation.expires_at <= now()
    or lower(account_email) <> invitation.email then
    raise exception 'The invitation is expired, used, revoked, or belongs to a different email address.';
  end if;
  if exists (select 1 from public.organization_memberships where organization_id=invitation.organization_id and user_id=auth.uid()) then
    raise exception 'You already belong to this organization.';
  end if;
  insert into public.organization_memberships(organization_id,user_id,role)
    values(invitation.organization_id,auth.uid(),invitation.role);
  update public.organization_invitations set accepted_at=now() where id=invitation.id;
  insert into public.organization_audit_events(organization_id,actor_id,action,subject_id,details)
    values(invitation.organization_id,auth.uid(),'invitation.accepted',invitation.id,jsonb_build_object('role',invitation.role));
  select slug into org_slug from public.organizations where id=invitation.organization_id;
  return org_slug;
end;
$$;
create function public.manage_organization_member(p_organization_id uuid, p_user_id uuid, p_role text)
returns void language plpgsql security definer set search_path = '' as $$
declare actor_role text; target_role text;
begin
  perform pg_advisory_xact_lock(hashtext(p_organization_id::text));
  actor_role := public.organization_role(p_organization_id);
  select role into target_role from public.organization_memberships
    where organization_id=p_organization_id and user_id=p_user_id for update;
  if coalesce(actor_role,'') not in ('owner','admin') or target_role is null
    or ((target_role='owner' or p_role='owner') and actor_role<>'owner') then
    raise exception 'You cannot change this membership.';
  end if;
  if target_role='owner' and p_role is distinct from 'owner'
    and (select count(*) from public.organization_memberships where organization_id=p_organization_id and role='owner') <= 1 then
    raise exception 'The last owner cannot be removed or demoted. Add another owner first.';
  end if;
  if p_role is null then
    delete from public.organization_memberships where organization_id=p_organization_id and user_id=p_user_id;
  else
    update public.organization_memberships set role=p_role where organization_id=p_organization_id and user_id=p_user_id;
  end if;
  update public.organization_invitations set revoked_at=now()
    where organization_id=p_organization_id and created_by=p_user_id
      and accepted_at is null and revoked_at is null
      and (coalesce(p_role,'') not in ('owner','admin') or (role='owner' and p_role is distinct from 'owner'));
  insert into public.organization_audit_events(organization_id,actor_id,action,subject_id,details)
    values(p_organization_id,auth.uid(),'membership.changed',p_user_id,jsonb_build_object('previous_role',target_role,'role',p_role));
end;
$$;

create function public.create_organization_key(p_organization_id uuid, p_label text, p_token_hash text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext(p_organization_id::text));
  if coalesce(public.organization_role(p_organization_id),'') not in ('owner','admin') then
    raise exception 'Organization administrator access is required.';
  end if;
  insert into public.lead_keys(organization_id,owner_id,label,token_hash)
    values(p_organization_id,auth.uid(),p_label,p_token_hash);
end;
$$;
create function public.revoke_organization_key(p_organization_id uuid, p_key_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext(p_organization_id::text));
  if coalesce(public.organization_role(p_organization_id),'') not in ('owner','admin') then
    raise exception 'Organization administrator access is required.';
  end if;
  delete from public.lead_keys where organization_id=p_organization_id and id=p_key_id;
  if not found then raise exception 'The key could not be found in this organization.'; end if;
end;
$$;
create function public.delete_organization_connection(p_organization_id uuid, p_connection_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext(p_organization_id::text));
  if coalesce(public.organization_role(p_organization_id),'') not in ('owner','admin') then
    raise exception 'Organization administrator access is required.';
  end if;
  delete from public.social_connections where organization_id=p_organization_id and id=p_connection_id;
  if not found then raise exception 'The connection could not be found in this organization.'; end if;
end;
$$;
drop function public.save_social_connection(uuid,text,text,text,timestamptz,text);
create function public.save_social_connection(
  p_organization_id uuid, p_owner_id uuid, p_provider text, p_account_id text,
  p_account_name text, p_expires_at timestamptz, p_encrypted_token text
) returns uuid language plpgsql security definer set search_path = '' as $$
declare connection_uuid uuid;
begin
  perform pg_advisory_xact_lock(hashtext(p_organization_id::text));
  if not exists (select 1 from public.organization_memberships
    where organization_id=p_organization_id and user_id=p_owner_id and role in ('owner','admin')) then
    raise exception 'Organization administrator access is required.';
  end if;
  insert into public.social_connections(organization_id,owner_id,provider,account_id,account_name,expires_at)
    values(p_organization_id,p_owner_id,p_provider,p_account_id,p_account_name,p_expires_at)
    on conflict(organization_id,provider) do update set account_id=excluded.account_id,
      account_name=excluded.account_name,expires_at=excluded.expires_at,connected_at=now()
    returning id into connection_uuid;
  insert into public.social_credentials(connection_id,encrypted_token)
    values(connection_uuid,p_encrypted_token)
    on conflict(connection_id) do update set encrypted_token=excluded.encrypted_token;
  return connection_uuid;
end;
$$;
revoke all on function public.save_social_connection(uuid,uuid,text,text,text,timestamptz,text) from public,anon,authenticated;
grant execute on function public.save_social_connection(uuid,uuid,text,text,text,timestamptz,text) to service_role;

revoke all on function public.list_organization_members(uuid), public.list_organization_invitations(uuid),
  public.create_organization_invite(uuid,text,text,text), public.revoke_organization_invite(uuid,uuid),
  public.accept_organization_invite(text), public.manage_organization_member(uuid,uuid,text),
  public.create_organization_key(uuid,text,text), public.revoke_organization_key(uuid,uuid),
  public.delete_organization_connection(uuid,uuid) from public,anon;
grant execute on function public.list_organization_members(uuid), public.list_organization_invitations(uuid),
  public.create_organization_invite(uuid,text,text,text), public.revoke_organization_invite(uuid,uuid),
  public.accept_organization_invite(text), public.manage_organization_member(uuid,uuid,text),
  public.create_organization_key(uuid,text,text), public.revoke_organization_key(uuid,uuid),
  public.delete_organization_connection(uuid,uuid) to authenticated;
