begin;
create table public.atlas_progress (
  owner uuid primary key references auth.users(id) on delete cascade,
  revision integer not null default 1 check (revision > 0),
  cities jsonb not null default '{}' check (jsonb_typeof(cities)='object'),
  marks jsonb not null default '[]' check (jsonb_typeof(marks)='array'),
  check (octet_length(cities::text) + octet_length(marks::text) < 1000000)
);
alter table public.atlas_progress enable row level security;
revoke all on public.atlas_progress from public, anon, authenticated;
grant select, insert, update on public.atlas_progress to authenticated;
create policy own_progress on public.atlas_progress for all to authenticated
  using (owner = (select auth.uid())) with check (owner = (select auth.uid()));
commit;
