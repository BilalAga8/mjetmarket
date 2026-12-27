-- v16: vetëm admini menaxhon partnerët dhe kategoritë; dyqanet nuk kanë më panel.
begin;
drop policy if exists "kerkesa: dyqanet lexojne" on part_requests;
drop policy if exists "allow all" on part_partners;
drop policy if exists "allow all" on part_categories;
create policy "partneret: vetem admini" on part_partners for all to authenticated
  using ((auth.jwt()->'app_metadata'->>'role') = 'admin') with check ((auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "kategorite: kushdo lexon" on part_categories for select to anon, authenticated using (true);
create policy "kategorite: vetem admini ndryshon" on part_categories for all to authenticated
  using ((auth.jwt()->'app_metadata'->>'role') = 'admin') with check ((auth.jwt()->'app_metadata'->>'role') = 'admin');
commit;
