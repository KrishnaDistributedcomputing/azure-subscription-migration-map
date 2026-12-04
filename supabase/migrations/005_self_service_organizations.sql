create function public.create_owned_organization(p_name text)
returns table(id uuid, name text, slug text)
language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  organization_id uuid := gen_random_uuid();
  organization_name text := trim(p_name);
  slug_base text;
  organization_slug text;
begin
  if actor is null or not exists (
    select 1 from auth.users where auth.users.id = actor and email_confirmed_at is not null
  ) then
    raise exception 'Sign in with an active account to create an organization.';
  end if;
  if organization_name is null or char_length(organization_name) not between 1 and 100 then
    raise exception 'Use an organization name between 1 and 100 characters.';
  end if;
  slug_base := trim(both '-' from regexp_replace(lower(organization_name), '[^a-z0-9]+', '-', 'g'));
  if slug_base = '' then slug_base := 'workspace'; end if;
  organization_slug := rtrim(left(slug_base, 26), '-') || '-' || replace(organization_id::text, '-', '');
  insert into public.organizations(id, name, slug) values(organization_id, organization_name, organization_slug);
  insert into public.organization_memberships(organization_id, user_id, role) values(organization_id, actor, 'owner');
  insert into public.organization_audit_events(organization_id, actor_id, action, subject_id, details)
    values(organization_id, actor, 'organization.created', actor, jsonb_build_object('method', 'self_service'));
  return query select organization_id, organization_name, organization_slug;
end;
$$;
revoke all on function public.create_owned_organization(text) from public, anon, service_role;
grant execute on function public.create_owned_organization(text) to authenticated;
