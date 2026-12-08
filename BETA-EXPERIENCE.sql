-- Run once after BETA-SETUP.sql. Existing reports and saves are preserved.
alter table public.beta_reports add column if not exists tracking uuid unique;
alter table public.beta_reports add column if not exists developer_notes text check (char_length(developer_notes)<=4000);
grant insert(tracking) on public.beta_reports to authenticated;
grant update(developer_notes) on public.beta_reports to authenticated;
create table if not exists public.beta_founders(user_id uuid primary key references auth.users(id) on delete cascade, awarded_at timestamptz not null default now());
alter table public.beta_founders enable row level security;
revoke all on public.beta_founders from anon, authenticated;
grant select on public.beta_founders to authenticated;
create policy beta_founder_self on public.beta_founders for select to authenticated using (user_id=auth.uid());
-- Award only to approved testers via SQL Editor:
-- insert into public.beta_founders(user_id) values ('USER-UUID') on conflict do nothing;
