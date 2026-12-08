-- Run once in Supabase SQL Editor as project owner. No existing save tables changed.
create table if not exists public.beta_admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.beta_admins enable row level security;
revoke all on public.beta_admins from anon, authenticated;
create or replace function public.beta_is_admin() returns boolean language sql stable security definer set search_path = '' as $$ select exists(select 1 from public.beta_admins where user_id = auth.uid()) $$;
revoke all on function public.beta_is_admin() from public;
grant execute on function public.beta_is_admin() to authenticated;
create table if not exists public.beta_reports (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 kind text not null check (kind in ('Bug','Feedback')), message text not null check (char_length(message) between 1 and 4000),
 version text not null check (char_length(version)<=30), build integer not null,
 diagnostics jsonb check (octet_length(diagnostics::text)<=4000), created_at timestamptz not null default now(),
 status text not null default 'new' check (status in ('new','reviewed','fixed'))
);
alter table public.beta_reports enable row level security;
revoke all on public.beta_reports from anon, authenticated;
grant insert(user_id,kind,message,version,build,diagnostics) on public.beta_reports to authenticated;
grant select on public.beta_reports to authenticated;
grant update(status) on public.beta_reports to authenticated;
create policy beta_submit on public.beta_reports for insert to authenticated with check (user_id=auth.uid());
create policy beta_read_admin on public.beta_reports for select to authenticated using (public.beta_is_admin());
create policy beta_update_admin on public.beta_reports for update to authenticated using (public.beta_is_admin()) with check (public.beta_is_admin());
-- Replace the UUID below with your own user ID from Authentication > Users, then run separately:
-- insert into public.beta_admins(user_id) values ('YOUR-USER-UUID');
