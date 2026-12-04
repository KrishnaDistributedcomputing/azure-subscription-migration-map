create table public.local_accounts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9][a-z0-9_-]{2,31}$')
);
alter table public.local_accounts enable row level security;
revoke all on public.local_accounts from public, anon, authenticated;
grant select on public.local_accounts to service_role;

create function public.enforce_local_username_account() returns trigger
language plpgsql security definer set search_path = '' as $$
declare account_name text := new.raw_app_meta_data->>'username';
begin
  if new.email like '%@accounts.socialdesk.invalid'
    or new.raw_app_meta_data->>'auth_method' = 'local_username' then
    if coalesce(new.raw_app_meta_data->>'auth_method', '') <> 'local_username'
      or account_name is null or account_name !~ '^[a-z0-9][a-z0-9_-]{2,31}$'
      or new.email is distinct from account_name || '@accounts.socialdesk.invalid' then
      raise exception 'Username accounts must be provisioned by an administrator.';
    end if;
    insert into public.local_accounts(user_id, username) values(new.id, account_name)
      on conflict (user_id) do update set username = excluded.username;
  else
    delete from public.local_accounts where user_id = new.id;
  end if;
  return new;
end;
$$;
revoke all on function public.enforce_local_username_account() from public, anon, authenticated;
create trigger enforce_local_username_account
after insert or update of email, raw_app_meta_data on auth.users
for each row execute function public.enforce_local_username_account();

insert into public.local_accounts(user_id, username)
select id, raw_app_meta_data->>'username' from auth.users
where raw_app_meta_data->>'auth_method' = 'local_username';

create function public.local_account_id(p_username text) returns uuid
language sql stable security definer set search_path = '' as $$
  select user_id from public.local_accounts where username = lower(trim(p_username));
$$;
revoke all on function public.local_account_id(text) from public, anon, authenticated;
grant execute on function public.local_account_id(text) to service_role;

update public.organization_invitations set revoked_at = now()
where accepted_at is null and revoked_at is null
  and email not like '%@accounts.socialdesk.invalid';

drop function public.list_organization_members(uuid);
create function public.list_organization_members(p_organization_id uuid)
returns table(user_id uuid, username text, role text, created_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  if coalesce(public.organization_role(p_organization_id), '') not in ('owner','admin') then
    raise exception 'Organization administrator access is required.';
  end if;
  return query select m.user_id,
    coalesce(u.raw_app_meta_data->>'username', 'Legacy account (' || u.id::text || ')'),
    m.role, m.created_at
    from public.organization_memberships m join auth.users u on u.id=m.user_id
    where m.organization_id=p_organization_id order by m.created_at, m.user_id;
end;
$$;
drop function public.list_organization_invitations(uuid);
create function public.list_organization_invitations(p_organization_id uuid)
returns table(id uuid, username text, role text, expires_at timestamptz, accepted_at timestamptz, revoked_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  if coalesce(public.organization_role(p_organization_id), '') not in ('owner','admin') then
    raise exception 'Organization administrator access is required.';
  end if;
  return query select i.id,
    case when i.email like '%@accounts.socialdesk.invalid' then split_part(i.email,'@',1) else 'Legacy email invitation' end,
    i.role,i.expires_at,i.accepted_at,i.revoked_at
    from public.organization_invitations i where i.organization_id=p_organization_id order by i.created_at desc;
end;
$$;
revoke all on function public.list_organization_members(uuid), public.list_organization_invitations(uuid) from public, anon;
grant execute on function public.list_organization_members(uuid), public.list_organization_invitations(uuid) to authenticated, service_role;
