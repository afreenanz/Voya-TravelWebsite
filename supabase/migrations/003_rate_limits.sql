-- 003 — shared rate limiting.
--
-- Before: each serverless instance counted requests in its own memory, so a
-- burst spread across instances was never limited. This table is shared by
-- every instance. Fixed windows: one row per (bucket, key, window start).
--
-- `key` is a SHA-256 hash computed by the backend, never a raw email or IP.
-- Old windows are deleted by the daily keep-alive schedule.
-- Idempotent. Run in Supabase → SQL Editor.

create table if not exists public.rate_limits (
  bucket       text        not null,
  key_hash     text        not null,
  window_start timestamptz not null,
  hits         int         not null default 0,
  primary key (bucket, key_hash, window_start)
);
create index if not exists rate_limits_window_idx on public.rate_limits (window_start);

alter table public.rate_limits enable row level security;
grant select, insert, update, delete on public.rate_limits to service_role;
revoke all on public.rate_limits from anon, authenticated;

-- Count one hit and return how many seconds the caller must wait (0 = allowed).
-- One statement, so concurrent requests from different instances can't race.
create or replace function public.rate_limit_hit(p_bucket text, p_key_hash text, p_limit int, p_window_s int)
returns int
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_start timestamptz := to_timestamp(floor(extract(epoch from now()) / p_window_s) * p_window_s);
  v_hits  int;
begin
  insert into public.rate_limits as r (bucket, key_hash, window_start, hits)
  values (p_bucket, p_key_hash, v_start, 1)
  on conflict (bucket, key_hash, window_start) do update set hits = r.hits + 1
  returning r.hits into v_hits;

  if v_hits > p_limit then
    return greatest(1, ceil(extract(epoch from (v_start + make_interval(secs => p_window_s) - now())))::int);
  end if;
  return 0;
end $$;

revoke all on function public.rate_limit_hit(text, text, int, int) from public, anon, authenticated;
grant execute on function public.rate_limit_hit(text, text, int, int) to service_role;

-- Delete windows older than a day; returns rows removed.
create or replace function public.rate_limits_prune() returns int
language sql security invoker set search_path = public as $$
  with d as (delete from public.rate_limits where window_start < now() - interval '1 day' returning 1)
  select count(*)::int from d;
$$;

revoke all on function public.rate_limits_prune() from public, anon, authenticated;
grant execute on function public.rate_limits_prune() to service_role;
