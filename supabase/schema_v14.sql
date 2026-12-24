-- ============================================================
-- v14: çmime në Lekë, adresë dërgese, dhe mbrojtje e porosive
-- Ekzekutoje në Supabase → SQL Editor PARA se të publikohet kodi.
-- ============================================================
alter table products       add column if not exists currency text not null default 'EUR' check (currency in ('EUR','ALL'));
alter table product_orders add column if not exists currency text not null default 'EUR' check (currency in ('EUR','ALL'));
alter table product_orders add column if not exists delivery_address text;
alter table product_orders add column if not exists payment_method text not null default 'dorezim';

-- SIGURI: v13 lejonte këdo të lexonte e të ndryshonte porositë
-- (emra, telefona). Tani vetëm admini.
drop policy if exists "admin read orders"   on product_orders;
drop policy if exists "admin update orders" on product_orders;
create policy "admin read orders" on product_orders
  for select using ((auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "admin update orders" on product_orders
  for update using ((auth.jwt()->'app_metadata'->>'role') = 'admin');
