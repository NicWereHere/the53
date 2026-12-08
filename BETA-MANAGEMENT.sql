-- Run after BETA-EXPERIENCE.sql. Admin-only RPCs; no save changes.
begin;
create or replace function public.beta_players338() returns table(user_id uuid, username text, awarded_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
 if not public.beta_is_admin() then raise exception 'Administrator access required' using errcode='42501'; end if;
 return query select u.id, coalesce(nullif(u.raw_user_meta_data->>'username',''),'Unnamed player'), f.awarded_at from auth.users u left join public.beta_founders f on f.user_id=u.id order by u.created_at desc;
end; $$;
create or replace function public.beta_award338(target uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
 if not public.beta_is_admin() then raise exception 'Administrator access required' using errcode='42501'; end if;
 insert into public.beta_founders(user_id) values(target) on conflict do nothing;
end; $$;
revoke all on function public.beta_players338() from public, anon, authenticated;
revoke all on function public.beta_award338(uuid) from public, anon, authenticated;
grant execute on function public.beta_players338() to authenticated;
grant execute on function public.beta_award338(uuid) to authenticated;
commit;
