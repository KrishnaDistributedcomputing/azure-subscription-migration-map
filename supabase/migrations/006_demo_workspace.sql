alter table public.organizations add column is_demo boolean not null default false;

create table public.demo_workspaces (
  user_id uuid primary key references auth.users(id) on delete cascade,
  organization_id uuid not null unique references public.organizations(id) on delete cascade
);
alter table public.demo_workspaces enable row level security;
revoke all on public.demo_workspaces from public, anon, authenticated;

create function public.create_demo_workspace()
returns table(id uuid, name text, slug text)
language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  workspace_id uuid;
begin
  if actor is null or not exists (
    select 1 from auth.users where auth.users.id = actor and email_confirmed_at is not null
  ) then
    raise exception 'Sign in with an active account to create a demo workspace.';
  end if;
  perform pg_advisory_xact_lock(hashtext('socialdesk-demo:' || actor::text));
  select d.organization_id into workspace_id from public.demo_workspaces d where d.user_id = actor;
  if workspace_id is not null then
    if not exists (
      select 1 from public.organization_memberships m where m.organization_id = workspace_id and m.user_id = actor
    ) then
      raise exception 'Your demo workspace access was removed. Contact its owner.';
    end if;
    return query select o.id, o.name, o.slug from public.organizations o where o.id = workspace_id;
    return;
  end if;

  select c.id into workspace_id from public.create_owned_organization('SocialDesk Demo') c;
  update public.organizations set is_demo = true where organizations.id = workspace_id;
  insert into public.demo_workspaces(user_id, organization_id) values(actor, workspace_id);

  insert into public.leads(
    organization_id, owner_id, name, handle, company, email, platform, stage, value, currency,
    notes, next_follow_up, external_id, created_at, updated_at
  )
  select workspace_id, actor, s.name, s.handle, s.company,
    'sample' || s.n || '@example.invalid', s.platform, s.stage, s.value, s.currency,
    '[SAMPLE - FICTIONAL] ' || s.country || '. ' || s.notes,
    case when s.stage in ('won', 'lost') then null else (now() at time zone 'UTC')::date + s.followup end,
    'socialdesk-sample-' || s.n,
    now() - make_interval(days => s.age), now() - make_interval(days => s.age)
  from (values
    (1, 'Olivia Chen', 'sample_olivia', 'Orchid Studio', 'instagram', 'qualified', 4800, 'SGD', 'Singapore', 0, 0, 'Discovery call complete. Prepare the monthly campaign proposal.'),
    (2, 'Ethan Tan', 'sample_ethan', 'Kopi Collective', 'tiktok', 'new', 2500, 'SGD', 'Singapore', 1, 1, 'Asked about short-form video packages. Share the sample brief.'),
    (3, 'Amelia Lim', 'sample_amelia', 'Harbour Bakes', 'manual', 'won', 7200, 'SGD', 'Singapore', 4, 0, 'Quarterly content package accepted. Schedule the fictional kickoff.'),
    (4, 'Maya Brooks', 'sample_maya', 'Maple & Moss', 'instagram', 'proposal', 6200, 'CAD', 'Canada', 2, -2, 'Proposal sent. Follow up on scope and delivery dates.'),
    (5, 'Noah Clarke', 'sample_noah', 'Cedar Coffee', 'tiktok', 'contacted', 3200, 'CAD', 'Canada', 6, 2, 'Interested in a product launch. Waiting for the creative brief.'),
    (6, 'Avery Reed', 'sample_avery', 'Northlight Goods', 'manual', 'lost', 1800, 'CAD', 'Canada', 25, 0, 'Budget postponed until next quarter. No outreach is scheduled.'),
    (7, 'Isla Bennett', 'sample_isla', 'Sunday Pantry', 'instagram', 'new', 2400, 'GBP', 'United Kingdom', 1, 0, 'Requested pricing for a launch-week campaign.'),
    (8, 'Theo Ellis', 'sample_theo', 'Bramble Studio', 'tiktok', 'qualified', 4500, 'GBP', 'United Kingdom', 9, 3, 'Audience and timeline confirmed. Draft the deliverables.'),
    (9, 'Freya Scott', 'sample_freya', 'Little Rituals', 'manual', 'won', 3600, 'GBP', 'United Kingdom', 18, 0, 'Monthly creative retainer approved. Record the sample handoff.'),
    (10, 'Adam Lee', 'sample_adam', 'Petal Kitchen', 'instagram', 'contacted', 5400, 'MYR', 'Malaysia', 3, -1, 'Discussed a menu launch. Send a sample content calendar.'),
    (11, 'Sara Wong', 'sample_sara', 'Morning Market', 'tiktok', 'proposal', 8200, 'MYR', 'Malaysia', 11, 4, 'Reviewing the creator collaboration proposal.'),
    (12, 'Daniel Yap', 'sample_daniel', 'Fern Collective', 'manual', 'won', 6500, 'MYR', 'Malaysia', 24, 0, 'Pilot campaign approved. Fictional onboarding is complete.'),
    (13, 'Alya Putri', 'sample_alya', 'Pagi Studio', 'instagram', 'qualified', 12500000, 'IDR', 'Indonesia', 5, 1, 'Discovery complete. Prepare a localized campaign outline.'),
    (14, 'Rafi Pratama', 'sample_rafi', 'Kita Coffee', 'tiktok', 'new', 8500000, 'IDR', 'Indonesia', 0, 2, 'Inbound sample inquiry about a video series.'),
    (15, 'Nadia Sari', 'sample_nadia', 'Ruang Goods', 'manual', 'lost', 6000000, 'IDR', 'Indonesia', 42, 0, 'Timing did not match the launch. Keep notes for later review.'),
    (16, 'Jordan Hayes', 'sample_jordan', 'Daylight Goods', 'instagram', 'proposal', 8500, 'USD', 'United States', 3, -3, 'Final proposal awaiting approval. Confirm the campaign scope.'),
    (17, 'Riley Morgan', 'sample_riley', 'Common Ground', 'tiktok', 'contacted', 3400, 'USD', 'United States', 8, 0, 'Introductory call held. Share three sample concepts.'),
    (18, 'Casey Quinn', 'sample_casey', 'Olive & Oak', 'manual', 'won', 5800, 'USD', 'United States', 14, 0, 'Launch package signed. Sample revenue is not a real payment.'),
    (19, 'Nila Perera', 'sample_nila', 'Cinnamon Studio', 'instagram', 'new', 180000, 'LKR', 'Sri Lanka', 2, 1, 'Asked about seasonal promotion packages. Arrange discovery.'),
    (20, 'Arun Silva', 'sample_arun', 'Lotus Pantry', 'tiktok', 'qualified', 320000, 'LKR', 'Sri Lanka', 12, 5, 'Goals agreed. Prepare the sample creator shortlist.'),
    (21, 'Tara Fernando', 'sample_tara', 'Palm Collective', 'manual', 'won', 240000, 'LKR', 'Sri Lanka', 27, 0, 'Retainer approved. Schedule the fictional planning session.'),
    (22, 'Chloe Parker', 'sample_chloe', 'Coastal Rituals', 'instagram', 'contacted', 4200, 'AUD', 'Australia', 4, -1, 'Discussed the summer range. Send the sample proposal.'),
    (23, 'Luca James', 'sample_luca', 'Wattle Coffee', 'tiktok', 'proposal', 7600, 'AUD', 'Australia', 16, 3, 'Awaiting feedback on the content production schedule.'),
    (24, 'Harper West', 'sample_harper', 'Fieldwork Studio', 'manual', 'lost', 2900, 'AUD', 'Australia', 38, 0, 'Project deferred. No further follow-up is scheduled.')
  ) as s(n, name, handle, company, platform, stage, value, currency, country, age, followup, notes);

  insert into public.organization_audit_events(organization_id, actor_id, action, subject_id, details)
    values(workspace_id, actor, 'organization.demo_seeded', actor,
      jsonb_build_object('sample_leads', 24, 'dataset_version', 1));
  return query select o.id, o.name, o.slug from public.organizations o where o.id = workspace_id;
end;
$$;
revoke all on function public.create_demo_workspace() from public, anon, service_role;
grant execute on function public.create_demo_workspace() to authenticated;
