-- Run after BETA-MANAGEMENT.sql. Existing awards preserved.
begin;
lock table public.beta_founders in access exclusive mode;
create sequence if not exists public.beta_founder_number339;
alter table public.beta_founders add column if not exists founder_number bigint;
select setval('public.beta_founder_number339', greatest(coalesce((select max(founder_number) from public.beta_founders),0)+1,1), false);
-- Assign existing founders in award-date order.
do $$ declare r record; begin
 for r in select user_id from public.beta_founders where founder_number is null order by awarded_at,user_id loop
 update public.beta_founders set founder_number=nextval('public.beta_founder_number339') where user_id=r.user_id;
 end loop;
end $$;
alter table public.beta_founders alter column founder_number set default nextval('public.beta_founder_number339');
alter table public.beta_founders alter column founder_number set not null;
create unique index if not exists beta_founder_number339_unique on public.beta_founders(founder_number);
create table if not exists public.beta_founder_period339 (singleton boolean primary key default true check(singleton), open boolean not null default true);
insert into public.beta_founder_period339(singleton) values(true) on conflict do nothing;
alter table public.beta_founder_period339 enable row level security;
revoke all on public.beta_founder_period339 from anon, authenticated;
create or replace function public.beta_award338(target uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
 if not public.beta_is_admin() then raise exception 'Administrator access required' using errcode='42501'; end if;
 if not exists(select 1 from public.beta_founder_period339 where singleton and open for share) then raise exception 'Founding period closed'; end if;
 insert into public.beta_founders(user_id) values(target) on conflict do nothing;
end; $$;
commit;
-- To permanently end awards through the game, run separately at beta end:
-- update public.beta_founder_period339 set open=false where singleton;
