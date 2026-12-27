-- ============================================================
-- MjetMarket v15: newsletter + mbrojtja e mesazheve dhe kërkesave
-- Ekzekutoje te Supabase > SQL Editor > New query > Run.
-- Nuk fshin asnjë të dhënë. Mund të ekzekutohet edhe dy herë.
-- ============================================================
begin;

-- 1) Email-et e newsletter-it: kushdo regjistrohet, vetëm admini i lexon
create table if not exists newsletter_subscribers (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique
             check (email = lower(email) and length(email) <= 254 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  created_at timestamptz not null default now()
);

-- 2) Rregullat e aksesit
do $$
declare p record;
begin
  for p in select policyname, tablename from pg_policies
           where schemaname = 'public'
             and tablename in ('newsletter_subscribers', 'contact_messages', 'part_requests')
  loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

alter table newsletter_subscribers enable row level security;
alter table contact_messages       enable row level security;
alter table part_requests          enable row level security;

grant insert on newsletter_subscribers to anon, authenticated;
grant select, delete on newsletter_subscribers to authenticated;

create policy "newsletter: kushdo regjistrohet" on newsletter_subscribers
  for insert to anon, authenticated with check (true);
create policy "newsletter: admini lexon" on newsletter_subscribers
  for select to authenticated using ((auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "newsletter: admini fshin" on newsletter_subscribers
  for delete to authenticated using ((auth.jwt()->'app_metadata'->>'role') = 'admin');

-- 3) Mesazhet e kontaktit: kushdo dërgon, vetëm admini lexon
create policy "kontakt: kushdo dergon" on contact_messages
  for insert to anon, authenticated with check (true);
create policy "kontakt: vetem admini" on contact_messages
  for all to authenticated
  using ((auth.jwt()->'app_metadata'->>'role') = 'admin')
  with check ((auth.jwt()->'app_metadata'->>'role') = 'admin');

-- 4) Kërkesat për pjesë: kushdo dërgon, lexojnë vetëm admini dhe dyqanet
create policy "kerkesa: kushdo dergon" on part_requests
  for insert to anon, authenticated with check (true);
create policy "kerkesa: vetem admini" on part_requests
  for all to authenticated
  using ((auth.jwt()->'app_metadata'->>'role') = 'admin')
  with check ((auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "kerkesa: dyqanet lexojne" on part_requests
  for select to authenticated
  using (exists (select 1 from shop_profiles s where s.id = auth.uid()));

commit;
