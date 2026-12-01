-- 002 — trips: real owner foreign key + numeric budget.
--
-- Before: trips were owned by a free-text `user_email` (no FK) and the budget
-- was a display string such as '₹50,000'. The Voya 2.0 tables already key on
-- users.id; this brings trips in line.
--
-- Safe to run on the live project BEFORE or AFTER deploying the matching code:
--   * new columns are added nullable and backfilled from existing data,
--   * a trigger fills user_id from user_email, so older code that only writes
--     user_email keeps working,
--   * "owner required" is a NOT VALID check added at the very end: enforced
--     for new/updated rows, while legacy rows with no owner are left untouched.
-- Idempotent: every statement can be re-run. Nothing is dropped.
-- Run in Supabase → SQL Editor.

-- ── 1. owner foreign key ───────────────────────────────────────────────────
alter table public.trips add column if not exists user_id uuid;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'trips_user_id_fkey') then
    alter table public.trips
      add constraint trips_user_id_fkey foreign key (user_id)
      references public.users (id) on delete cascade;
  end if;
end $$;

update public.trips t
   set user_id = u.id
  from public.users u
 where t.user_id is null
   and t.user_email is not null
   and u.email = lower(t.user_email);

-- Fill user_id on insert/update when a caller only provides user_email.
create or replace function public.trips_fill_user_id() returns trigger
language plpgsql set search_path = public as $$
begin
  if new.user_id is null and new.user_email is not null then
    select id into new.user_id from public.users where email = lower(new.user_email);
  end if;
  return new;
end $$;

drop trigger if exists trips_fill_user_id on public.trips;
create trigger trips_fill_user_id before insert or update on public.trips
  for each row execute function public.trips_fill_user_id();

create index if not exists trips_user_id_idx on public.trips (user_id, id desc);

-- ── 2. numeric budget ──────────────────────────────────────────────────────
-- `budget` stays as the display label; these hold the parsed value.
alter table public.trips add column if not exists budget_amount   numeric(14, 2);
alter table public.trips add column if not exists budget_currency text;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'trips_budget_amount_nonneg') then
    alter table public.trips add constraint trips_budget_amount_nonneg check (budget_amount is null or budget_amount >= 0);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'trips_budget_currency_iso') then
    alter table public.trips add constraint trips_budget_currency_iso check (budget_currency is null or budget_currency ~ '^[A-Z]{3}$');
  end if;
end $$;

-- Backfill from strings like '₹50,000', '60000', '$1,200', 'USD 900'.
update public.trips
   set budget_amount = nullif(regexp_replace(budget, '[^0-9.]', '', 'g'), '')::numeric,
       budget_currency = case
         when budget ~ '\$|USD' then 'USD'
         when budget ~ '€|EUR'  then 'EUR'
         when budget ~ '£|GBP'  then 'GBP'
         else 'INR' end
 where budget_amount is null
   and budget ~ '[0-9]'
   and regexp_replace(budget, '[^0-9.]', '', 'g') ~ '^[0-9]+(\.[0-9]+)?$';

-- ── 3. timestamps with time zone ───────────────────────────────────────────
-- The live column was created as `timestamp` (no zone); values were written by
-- now() in UTC, so they are reinterpreted as UTC.
do $$ begin
  if (select data_type from information_schema.columns
       where table_schema = 'public' and table_name = 'trips' and column_name = 'created_at')
     = 'timestamp without time zone' then
    alter table public.trips alter column created_at type timestamptz using created_at at time zone 'UTC';
  end if;
end $$;

-- ── 4. owner required (LAST) ───────────────────────────────────────────────
-- Every new or changed trip must have an owner. NOT VALID skips existing rows
-- (legacy rows saved before sign-in existed have no email), but Postgres still
-- checks any row that is UPDATEd afterwards, so this must come after the
-- backfills above. Any future data fix that touches those legacy rows must
-- either skip them (where user_id is not null) or delete them first.
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'trips_user_id_required') then
    alter table public.trips add constraint trips_user_id_required check (user_id is not null) not valid;
  end if;
end $$;
