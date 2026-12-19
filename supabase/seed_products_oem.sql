-- ============================================================
-- Pjesë kryesore me numra OEM — DRAFT
-- ============================================================
-- Të gjitha futen me is_active = false. VERIFIKOJI numrat OEM (me një
-- dyqan partner ose me katalogun origjinal sipas VIN-it) para se t'i
-- aktivizosh nga /admin/produktet. Një motor mund të ketë variante të
-- ndryshme sipas vitit/shasisë.
--
-- Çmimet lihen bosh ("Çmim me kërkesë"); shops_count = 0.
-- Fotot: pa photo_key → faqja shfaq foton e kategorisë.
-- Ekzekuto një herë në Supabase → SQL Editor.
-- ============================================================

insert into products
  (name, oem_code, category, quality, compatible_makes, compatible_models, year_from, year_to, price_from, price_to, shops_count, is_active)
values
-- ---------- VW / Audi / Skoda / Seat ----------
('Filtër vaji 1.6 / 2.0 TDI (EA189)', '03L115562', 'Filtro Vaji', 'oem',
  array['Volkswagen','Audi','Skoda','Seat'],
  array['Golf','Passat','Polo','Tiguan','Touran','Caddy','A3','A4','A6','Q5','Octavia','Superb','Fabia','Leon'],
  2008, 2015, null, null, 0, false),

('Filtër vaji 1.6 / 2.0 TDI (EA288)', '03N115562B', 'Filtro Vaji', 'oem',
  array['Volkswagen','Audi','Skoda','Seat'],
  array['Golf','Passat','Tiguan','Touran','T-Roc','A3','A4','Q3','Octavia','Superb','Kodiaq','Leon'],
  2012, null, null, null, 0, false),

('Filtër vaji 1.2 / 1.4 / 1.5 TSI (EA211)', '04E115561H', 'Filtro Vaji', 'oem',
  array['Volkswagen','Audi','Skoda','Seat'],
  array['Golf','Polo','Passat','T-Roc','A1','A3','Octavia','Fabia','Karoq','Ibiza','Leon'],
  2012, null, null, null, 0, false),

('Filtër ajri 1.6 / 2.0 TDI (platforma MQB)', '5Q0129620B', 'Filtro Ajri', 'oem',
  array['Volkswagen','Audi','Skoda','Seat'],
  array['Golf','Touran','A3','Octavia','Leon'],
  2012, 2020, null, null, 0, false),

('Filtër kabine me karbon aktiv', '1K1819653B', 'Filtro Kabine', 'oem',
  array['Volkswagen','Audi','Skoda','Seat'],
  array['Golf','Passat','Touran','Caddy','Jetta','Tiguan','A3','Octavia','Superb','Leon'],
  2003, 2015, null, null, 0, false),

('Filtër kabine (platforma MQB)', '5Q0819653', 'Filtro Kabine', 'oem',
  array['Volkswagen','Audi','Skoda','Seat'],
  array['Golf','Passat','Touran','Tiguan','A3','Q2','Octavia','Superb','Kodiaq','Leon'],
  2012, null, null, null, 0, false),

('Cubeta frenash para (disk 288 / 312 mm)', '1K0698151', 'Cubeta Frenash', 'oem',
  array['Volkswagen','Audi','Skoda','Seat'],
  array['Golf','Jetta','Touran','Caddy','A3','Octavia','Leon'],
  2003, 2013, null, null, 0, false),

-- ---------- Mercedes-Benz ----------
('Filtër vaji 2.2 CDI (OM651)', 'A6511800109', 'Filtro Vaji', 'oem',
  array['Mercedes-Benz'],
  array['C-Class','E-Class','Sprinter','Vito','GLK','ML','GLC'],
  2008, null, null, null, 0, false),

('Filtër vaji 2.2 CDI (OM646)', 'A6461840025', 'Filtro Vaji', 'oem',
  array['Mercedes-Benz'],
  array['C-Class','E-Class','Sprinter','Vito'],
  2002, 2010, null, null, 0, false),

('Filtër vaji 3.0 V6 CDI (OM642)', 'A6421800009', 'Filtro Vaji', 'oem',
  array['Mercedes-Benz'],
  array['C-Class','E-Class','ML','GL','Sprinter','S-Class'],
  2005, null, null, null, 0, false),

('Filtër ajri 2.2 CDI (OM651)', 'A6510940004', 'Filtro Ajri', 'oem',
  array['Mercedes-Benz'],
  array['C-Class','E-Class'],
  2008, 2015, null, null, 0, false),

('Filtër kabine me karbon aktiv', 'A2048300018', 'Filtro Kabine', 'oem',
  array['Mercedes-Benz'],
  array['C-Class','E-Class','GLK'],
  2007, 2016, null, null, 0, false),

('Filtër karburanti 2.2 CDI (OM651)', 'A6510901652', 'Filtro Karburanti', 'oem',
  array['Mercedes-Benz'],
  array['C-Class','E-Class'],
  2008, 2015, null, null, 0, false),

-- ---------- BMW ----------
('Filtër vaji naftë N47 / N57', '11428507683', 'Filtro Vaji', 'oem',
  array['BMW'],
  array['1 Series','3 Series','5 Series','X1','X3','X5'],
  2007, 2015, null, null, 0, false),

('Filtër vaji naftë B47 / B57', '11428575211', 'Filtro Vaji', 'oem',
  array['BMW'],
  array['1 Series','3 Series','5 Series','X1','X3','X5'],
  2014, null, null, null, 0, false),

('Filtër ajri naftë N47 (E81/E87/E90)', '13717797465', 'Filtro Ajri', 'oem',
  array['BMW'],
  array['1 Series','3 Series','X1'],
  2007, 2013, null, null, 0, false),

('Filtër karburanti naftë N47 (E90)', '13327811227', 'Filtro Karburanti', 'oem',
  array['BMW'],
  array['1 Series','3 Series','X1'],
  2007, 2013, null, null, 0, false),

-- ---------- Toyota ----------
('Filtër vaji (kartushë) 1.6 / 1.8 Valvematic', '04152-YZZA6', 'Filtro Vaji', 'oem',
  array['Toyota'],
  array['Corolla','Auris','C-HR','Verso'],
  2007, null, null, null, 0, false),

-- ---------- Fiat ----------
('Filtër vaji (kartushë) 1.3 Multijet', '55223416', 'Filtro Vaji', 'oem',
  array['Fiat'],
  array['Punto','Grande Punto','Panda','Doblo','500','Idea'],
  2003, null, null, null, 0, false);
