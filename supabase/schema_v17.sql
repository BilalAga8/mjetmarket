-- v17: shikimet e mjeteve. Kushdo regjistron një shikim, vetëm pronari dhe admini i lexojnë.
-- Mund të ekzekutohet pa problem edhe nëse tabela ekziston.
begin;
create table if not exists vehicle_views (
  id         uuid primary key default gen_random_uuid(),
  vehicle_id uuid references vehicles(id) on delete cascade not null,
  created_at timestamptz default now()
);
create index if not exists vehicle_views_vehicle_id_idx on vehicle_views (vehicle_id);
alter table vehicle_views enable row level security;
grant insert on vehicle_views to anon, authenticated;
grant select on vehicle_views to authenticated;
drop policy if exists "shikimet: kushdo regjistron" on vehicle_views;
drop policy if exists "shikimet: pronari lexon" on vehicle_views;
create policy "shikimet: kushdo regjistron" on vehicle_views
  for insert to anon, authenticated with check (true);
create policy "shikimet: pronari lexon" on vehicle_views
  for select to authenticated using (
    exists (select 1 from vehicles v where v.id = vehicle_views.vehicle_id and v.user_id = auth.uid())
    or (auth.jwt()->'app_metadata'->>'role') = 'admin'
  );
commit;
