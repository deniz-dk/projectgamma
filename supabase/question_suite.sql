-- Question Suite: questions, attempts, saved sets and flags, in Infrared's Supabase project (gamma schema).
-- Not applied yet. Apply once (SQL editor or a migration) when Nali says yes. Safe to run twice.
-- The questions themselves are NOT in this repo: tools/qs_import.py turns a private bank.json into insert statements.
--
-- Who can read what:
--   gamma.questions  read-only, and only for signed-in accounts that have joined Project Gamma (public.site_members, site 'gamma').
--                    Nobody can write it through the API; the import runs as the project owner.
--   gamma.attempts, gamma.qsets, gamma.qmarks   each person sees and changes only their own rows (same rule as gamma.progress).

create schema if not exists gamma;

create table if not exists gamma.questions (
  id text primary key check (id ~ '^[a-z0-9-]{3,80}$'),
  course text not null check (course ~ '^[a-z0-9-]{1,40}$'),
  block text not null check (block ~ '^[a-z0-9-]{1,40}$'),
  wk int check (wk between 0 and 60),
  lec text check (lec ~ '^[a-z0-9-]{1,60}$'),
  sec_i int check (sec_i between 0 and 200),
  src text not null check (src ~ '^[a-z0-9-]{1,30}$'),
  skill text not null check (skill in ('recall', 'mech', 'dx', 'next', 'data', 'pharm', 'ethics')),
  kind text not null check (kind in ('one', 'many', 'self')),
  body jsonb not null check (jsonb_typeof(body) = 'object' and pg_column_size(body) < 60000),
  hidden boolean not null default false,
  updated_at timestamptz not null default now()
);
create index if not exists questions_block on gamma.questions (block);
create index if not exists questions_lec on gamma.questions (lec);

create table if not exists gamma.attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  qid text not null references gamma.questions (id) on delete cascade,
  picked text[] not null default '{}' check (cardinality(picked) <= 12),
  correct boolean not null,
  ms int check (ms between 0 and 3600000),
  mode text not null check (mode in ('tutor', 'test', 'review', 'quiz')),
  set_id uuid,
  at timestamptz not null default now()
);
create index if not exists attempts_user_at on gamma.attempts (user_id, at desc);
create index if not exists attempts_user_q on gamma.attempts (user_id, qid);

create table if not exists gamma.qsets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  kind text not null default 'set' check (kind in ('set', 'exam', 'session')),
  spec jsonb not null default '{}' check (jsonb_typeof(spec) = 'object' and pg_column_size(spec) < 20000),
  qids text[] not null check (cardinality(qids) between 1 and 400),
  state jsonb not null default '{}' check (jsonb_typeof(state) = 'object' and pg_column_size(state) < 120000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists qsets_user on gamma.qsets (user_id, updated_at desc);

create table if not exists gamma.qmarks (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  qid text not null references gamma.questions (id) on delete cascade,
  flag boolean not null default false,
  note text check (char_length(note) <= 2000),
  updated_at timestamptz not null default now(),
  primary key (user_id, qid)
);

alter table gamma.questions enable row level security;
alter table gamma.attempts enable row level security;
alter table gamma.qsets enable row level security;
alter table gamma.qmarks enable row level security;

-- Signed in and joined Project Gamma (the same test gamma.progress uses)
drop policy if exists "members read questions" on gamma.questions;
create policy "members read questions" on gamma.questions for select to authenticated
  using (not hidden and exists (select 1 from public.site_members m where m.user_id = (select auth.uid()) and m.site = 'gamma'));

drop policy if exists "own attempts" on gamma.attempts;
create policy "own attempts" on gamma.attempts for all to authenticated
  using ((select auth.uid()) = user_id and exists (select 1 from public.site_members m where m.user_id = (select auth.uid()) and m.site = 'gamma'))
  with check ((select auth.uid()) = user_id and exists (select 1 from public.site_members m where m.user_id = (select auth.uid()) and m.site = 'gamma'));

drop policy if exists "own sets" on gamma.qsets;
create policy "own sets" on gamma.qsets for all to authenticated
  using ((select auth.uid()) = user_id and exists (select 1 from public.site_members m where m.user_id = (select auth.uid()) and m.site = 'gamma'))
  with check ((select auth.uid()) = user_id and exists (select 1 from public.site_members m where m.user_id = (select auth.uid()) and m.site = 'gamma'));

drop policy if exists "own marks" on gamma.qmarks;
create policy "own marks" on gamma.qmarks for all to authenticated
  using ((select auth.uid()) = user_id and exists (select 1 from public.site_members m where m.user_id = (select auth.uid()) and m.site = 'gamma'))
  with check ((select auth.uid()) = user_id and exists (select 1 from public.site_members m where m.user_id = (select auth.uid()) and m.site = 'gamma'));

-- Table rights: anon gets nothing (it has no use of the gamma schema either); signed-in accounts read questions only.
revoke all on gamma.questions, gamma.attempts, gamma.qsets, gamma.qmarks from anon, authenticated;
grant select on gamma.questions to authenticated;
grant select, insert, delete on gamma.attempts to authenticated;
grant select, insert, update, delete on gamma.qsets to authenticated;
grant select, insert, update, delete on gamma.qmarks to authenticated;
