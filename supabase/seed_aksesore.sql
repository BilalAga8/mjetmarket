-- 10 aksesorë, çmimi = 2x çmimi i furnitorit (24.12.2026). Ekzekutoje NJË herë, pas schema_v14.sql.
insert into products
  (name, category, quality, photo_key, compatible_makes, compatible_models, price_from, currency, shops_count, is_active)
values
('Kompresor portabël për goma 12V', 'Aksesore', 'ekonomike', '/products/kompresor-12v.svg', array[]::text[], array[]::text[], 2800, 'ALL', 0, true),
('Mini-kompresor ajri me bateri 80W', 'Aksesore', 'ekonomike', '/products/mini-kompresor.svg', array[]::text[], array[]::text[], 3000, 'ALL', 0, true),
('Kamera parkimi për makinë', 'Aksesore', 'ekonomike', '/products/kamera-parkimi.svg', array[]::text[], array[]::text[], 1800, 'ALL', 0, true),
('Monitor 5 inç për kamerën e parkimit', 'Aksesore', 'ekonomike', '/products/monitor-5.svg', array[]::text[], array[]::text[], 2400, 'ALL', 0, true),
('Skaner OBD për gabimet e makinës', 'Aksesore', 'ekonomike', '/products/skaner-obd.svg', array[]::text[], array[]::text[], 2000, 'ALL', 0, true),
('Testues voltazhi për makinë', 'Aksesore', 'ekonomike', '/products/testues-voltazhi.svg', array[]::text[], array[]::text[], 400, 'ALL', 0, true),
('Pasqyra blind spot (set 2 copë)', 'Aksesore', 'ekonomike', '/products/blind-spot.svg', array[]::text[], array[]::text[], 300, 'ALL', 0, true),
('Organizues sediljeje me tavolinë', 'Aksesore', 'ekonomike', '/products/organizues.svg', array[]::text[], array[]::text[], 2600, 'ALL', 0, true),
('Kavo për ndezje baterie 2000A', 'Aksesore', 'ekonomike', '/products/kavo-baterie.svg', array[]::text[], array[]::text[], 2000, 'ALL', 0, true),
('Fikse zjarri 1 kg me mbajtëse', 'Aksesore', 'ekonomike', '/products/fikse-zjarri.svg', array[]::text[], array[]::text[], 1200, 'ALL', 0, true);
