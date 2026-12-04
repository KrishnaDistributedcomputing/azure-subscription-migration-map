create schema if not exists feedback_private;
revoke all on schema feedback_private from public, anon, authenticated;

create table feedback_private.settings (
  singleton boolean primary key default true check (singleton),
  token_hash text check (token_hash ~ '^[a-f0-9]{64}$')
);
alter table feedback_private.settings enable row level security;
insert into feedback_private.settings(singleton) values (true);

create table feedback_private.submission_limits (
  rate_key text not null,
  window_start timestamptz not null,
  submissions integer not null check (submissions between 1 and 1000),
  primary key (rate_key, window_start)
);
alter table feedback_private.submission_limits enable row level security;
create index feedback_limit_age on feedback_private.submission_limits(window_start);
revoke all on all tables in schema feedback_private from public, anon, authenticated;

create table public.product_feedback (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null unique,
  interest text not null check (interest in ('yes','maybe','free_only','no')),
  amount numeric(20,4) check (amount > 0 and amount <= 999999999),
  currency text not null check (currency ~ '^[A-Z]{3}$'),
  billing_period text not null check (billing_period in ('monthly','annual','one_time')),
  comments text not null check (char_length(comments) <= 2000),
  research_consent boolean not null check (research_consent),
  created_at timestamptz not null default now(),
  check (
    (interest = 'yes' and amount is not null)
    or interest = 'maybe'
    or (interest in ('free_only','no') and amount is null)
  )
);
create index product_feedback_created on public.product_feedback(created_at desc);
alter table public.product_feedback enable row level security;
revoke all on public.product_feedback from public, anon, authenticated;
grant select on public.product_feedback to service_role;

create function public.submit_product_feedback(
  p_token text, p_rate_key text, p_request_id uuid, p_interest text,
  p_amount numeric, p_currency text, p_billing_period text, p_comments text, p_consent boolean
) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  existing public.product_feedback;
  saved_id uuid;
  accepted integer;
  current_window timestamptz := date_trunc('hour', now());
begin
  if p_token is null or char_length(p_token) <> 64
    or not exists (
      select 1 from feedback_private.settings
      where token_hash = encode(sha256(convert_to(p_token, 'UTF8')), 'hex')
    ) then
    raise exception 'feedback_submission_unavailable' using errcode = '42501';
  end if;
  if p_rate_key is null or p_rate_key !~ '^[a-f0-9]{64}$' or p_request_id is null then
    raise exception 'Invalid feedback submission.' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(p_request_id::text, 0));
  select * into existing from public.product_feedback where request_id = p_request_id;
  if found then
    if existing.interest = p_interest and existing.amount is not distinct from p_amount
      and existing.currency = p_currency and existing.billing_period = p_billing_period
      and existing.comments = p_comments and existing.research_consent = p_consent then
      return existing.id;
    end if;
    raise exception 'Feedback request already used.' using errcode = '23505';
  end if;

  delete from feedback_private.submission_limits where window_start < now() - interval '2 days';
  insert into feedback_private.submission_limits values ('global', current_window, 1)
    on conflict (rate_key, window_start) do update
      set submissions = feedback_private.submission_limits.submissions + 1
      where feedback_private.submission_limits.submissions < 1000
    returning submissions into accepted;
  if accepted is null then raise exception 'feedback_rate_limit' using errcode = 'P0001'; end if;
  accepted := null;
  insert into feedback_private.submission_limits values (p_rate_key, current_window, 1)
    on conflict (rate_key, window_start) do update
      set submissions = feedback_private.submission_limits.submissions + 1
      where feedback_private.submission_limits.submissions < 5
    returning submissions into accepted;
  if accepted is null then raise exception 'feedback_rate_limit' using errcode = 'P0001'; end if;

  insert into public.product_feedback(request_id,interest,amount,currency,billing_period,comments,research_consent)
    values (p_request_id,p_interest,p_amount,p_currency,p_billing_period,p_comments,p_consent)
    returning id into saved_id;
  return saved_id;
end;
$$;
revoke all on function public.submit_product_feedback(text,text,uuid,text,numeric,text,text,text,boolean) from public;
grant execute on function public.submit_product_feedback(text,text,uuid,text,numeric,text,text,text,boolean) to anon, authenticated, service_role;

create view public.product_feedback_pricing_summary with (security_invoker = true) as
  select interest, currency, billing_period, count(*) as responses,
    count(amount) as priced_responses,
    min(amount) as minimum_price, max(amount) as maximum_price,
    round(avg(amount), 4) as average_price,
    percentile_cont(0.5) within group (order by amount) as median_price
  from public.product_feedback group by interest, currency, billing_period;
revoke all on public.product_feedback_pricing_summary from public, anon, authenticated;
grant select on public.product_feedback_pricing_summary to service_role;
