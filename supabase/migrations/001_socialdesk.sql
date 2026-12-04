create table public.leads (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  handle text not null default '' check (char_length(handle) <= 100),
  email text not null default '',
  phone text not null default '' check (char_length(phone) <= 40),
  company text not null default '' check (char_length(company) <= 120),
  platform text not null check (platform in ('instagram', 'tiktok', 'manual')),
  stage text not null default 'new' check (stage in ('new', 'contacted', 'qualified', 'proposal', 'won', 'lost')),
  value numeric(12,2) not null default 0 check (value >= 0 and value <= 999999999),
  notes text not null default '' check (char_length(notes) <= 5000),
  next_follow_up date,
  external_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (owner_id, platform, external_id)
);
create index leads_owner_created on public.leads (owner_id, created_at desc);
create index leads_followups on public.leads (owner_id, next_follow_up);

create function public.touch_lead() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
create trigger lead_updated before update on public.leads
for each row execute function public.touch_lead();

create table public.social_connections (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  provider text not null check (provider in ('instagram', 'tiktok')),
  account_id text not null,
  account_name text not null,
  connected_at timestamptz not null default now(),
  expires_at timestamptz not null,
  unique (owner_id, provider)
);
create table public.social_credentials (
  connection_id uuid primary key references public.social_connections(id) on delete cascade,
  encrypted_token text not null
);
create table public.lead_keys (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  label text not null check (char_length(label) between 1 and 80),
  token_hash text not null unique,
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;
alter table public.social_connections enable row level security;
alter table public.social_credentials enable row level security;
alter table public.lead_keys enable row level security;

create policy "Read own leads" on public.leads for select to authenticated using ((select auth.uid()) = owner_id);
create policy "Create own leads" on public.leads for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "Update own leads" on public.leads for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "Delete own leads" on public.leads for delete to authenticated using ((select auth.uid()) = owner_id);
create policy "Read own connections" on public.social_connections for select to authenticated using ((select auth.uid()) = owner_id);
create policy "Read own key metadata" on public.lead_keys for select to authenticated using ((select auth.uid()) = owner_id);

revoke all on public.social_credentials from anon, authenticated;
revoke all on public.lead_keys from anon, authenticated;
grant select (id, owner_id, label, created_at) on public.lead_keys to authenticated;
revoke insert, update, delete on public.social_connections from anon, authenticated;

create function public.limit_lead_keys() returns trigger
language plpgsql set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext(new.owner_id::text));
  if (select count(*) from public.lead_keys where owner_id = new.owner_id) >= 5 then
    raise exception 'Revoke an existing key before creating another (maximum 5).';
  end if;
  return new;
end;
$$;
create trigger lead_key_limit before insert on public.lead_keys
for each row execute function public.limit_lead_keys();

create function public.save_social_connection(
  p_owner_id uuid, p_provider text, p_account_id text,
  p_account_name text, p_expires_at timestamptz, p_encrypted_token text
) returns uuid language plpgsql set search_path = '' as $$
declare connection_uuid uuid;
begin
  insert into public.social_connections (owner_id, provider, account_id, account_name, expires_at)
  values (p_owner_id, p_provider, p_account_id, p_account_name, p_expires_at)
  on conflict (owner_id, provider) do update set
    account_id = excluded.account_id, account_name = excluded.account_name,
    expires_at = excluded.expires_at, connected_at = now()
  returning id into connection_uuid;
  insert into public.social_credentials (connection_id, encrypted_token)
  values (connection_uuid, p_encrypted_token)
  on conflict (connection_id) do update set encrypted_token = excluded.encrypted_token;
  return connection_uuid;
end;
$$;
revoke all on function public.save_social_connection(uuid, text, text, text, timestamptz, text) from public, anon, authenticated;
grant execute on function public.save_social_connection(uuid, text, text, text, timestamptz, text) to service_role;
