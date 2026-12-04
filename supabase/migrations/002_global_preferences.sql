create table public.account_preferences (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  country_code text not null check (country_code in (
    'AC','AD','AE','AF','AG','AI','AL','AM','AO','AQ','AR','AS','AT','AU','AW','AX','AZ',
    'BA','BB','BD','BE','BF','BG','BH','BI','BJ','BL','BM','BN','BO','BQ','BR','BS','BT','BV','BW','BY','BZ',
    'CA','CC','CD','CF','CG','CH','CI','CK','CL','CM','CN','CO','CR','CU','CV','CW','CX','CY','CZ',
    'DE','DJ','DK','DM','DO','DZ','EC','EE','EG','EH','ER','ES','ET','FI','FJ','FK','FM','FO','FR',
    'GA','GB','GD','GE','GF','GG','GH','GI','GL','GM','GN','GP','GQ','GR','GS','GT','GU','GW','GY',
    'HK','HM','HN','HR','HT','HU','ID','IE','IL','IM','IN','IO','IQ','IR','IS','IT','JE','JM','JO','JP',
    'KE','KG','KH','KI','KM','KN','KP','KR','KW','KY','KZ','LA','LB','LC','LI','LK','LR','LS','LT','LU','LV','LY',
    'MA','MC','MD','ME','MF','MG','MH','MK','ML','MM','MN','MO','MP','MQ','MR','MS','MT','MU','MV','MW','MX','MY','MZ',
    'NA','NC','NE','NF','NG','NI','NL','NO','NP','NR','NU','NZ','OM','PA','PE','PF','PG','PH','PK','PL','PM','PN','PR','PS','PT','PW','PY',
    'QA','RE','RO','RS','RU','RW','SA','SB','SC','SD','SE','SG','SH','SI','SJ','SK','SL','SM','SN','SO','SR','SS','ST','SV','SX','SY','SZ',
    'TA','TC','TD','TF','TG','TH','TJ','TK','TL','TM','TN','TO','TR','TT','TV','TW','TZ',
    'UA','UG','UM','US','UY','UZ','VA','VC','VE','VG','VI','VN','VU','WF','WS','XK','YE','YT','ZA','ZM','ZW'
  )),
  currency text not null check (currency ~ '^[A-Z]{3}$'),
  locale text not null check (char_length(locale) between 2 and 35),
  timezone text not null check (char_length(timezone) between 1 and 80)
);

alter table public.account_preferences enable row level security;
revoke all on public.account_preferences from anon, authenticated;
grant select, insert, update on public.account_preferences to authenticated;
create policy "Read own preferences" on public.account_preferences for select to authenticated using ((select auth.uid()) = owner_id);
create policy "Create own preferences" on public.account_preferences for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "Update own preferences" on public.account_preferences for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);

alter table public.leads add column currency text not null default 'USD' check (currency ~ '^[A-Z]{3}$');
alter table public.leads alter column value type numeric(15,4);
