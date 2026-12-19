"use server";

import { supabaseAdmin } from "@/lib/supabase-admin";

// Veprime për vizitorët që regjistrohen gjatë shtimit të mjetit, kur Supabase
// kërkon konfirmim emaili dhe ende nuk ka sesion. Lejohen vetëm për një
// llogari të sapokrijuar e të pakonfirmuar, me email që përputhet.

const MAX_AGE_MS = 30 * 60 * 1000; // 30 minuta nga krijimi i llogarisë
const MAX_GUEST_VEHICLES = 3;
const MAX_IMAGES = 10;
const BUCKET = "vehicle-images";

export type GuestVehicleInput = {
  category: string;
  brand: string;
  model: string;
  year: number;
  km: number;
  color: string;
  price: number;
  fuel: string;
  transmission: string;
  city: string | null;
  tire_condition: number | null;
  exchange: string | null;
  hp: number;
  engine_cc: number;
  consumption: number;
  description: string | null;
  doors: number | null;
  phone: string | null;
  images: string[];
};

async function verifyPendingUser(userId: string, email: string) {
  if (typeof userId !== "string" || typeof email !== "string") return false;
  const { data, error } = await supabaseAdmin.auth.admin.getUserById(userId);
  if (error || !data.user) return false;
  const u = data.user;
  if ((u.email ?? "").toLowerCase() !== email.trim().toLowerCase()) return false;
  if (u.email_confirmed_at) return false; // i konfirmuar → duhet të hyjë normalisht
  if (Date.now() - new Date(u.created_at).getTime() > MAX_AGE_MS) return false;
  return true;
}

export async function prepareGuestUploads(userId: string, email: string, exts: string[]) {
  if (!(await verifyPendingUser(userId, email))) {
    return { error: "Sesioni skadoi. Rifresko faqen dhe provo përsëri." as string, uploads: [] };
  }
  const uploads: { path: string; token: string; publicUrl: string }[] = [];
  for (const raw of exts.slice(0, MAX_IMAGES)) {
    const ext = /^[a-z0-9]{1,5}$/i.test(raw) ? raw.toLowerCase() : "jpg";
    const path = `${userId}/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
    const { data, error } = await supabaseAdmin.storage.from(BUCKET).createSignedUploadUrl(path);
    if (error || !data) continue;
    const { data: { publicUrl } } = supabaseAdmin.storage.from(BUCKET).getPublicUrl(path);
    uploads.push({ path: data.path, token: data.token, publicUrl });
  }
  return { error: null, uploads };
}

export async function insertGuestVehicle(userId: string, email: string, v: GuestVehicleInput) {
  if (!(await verifyPendingUser(userId, email))) {
    return { error: "Sesioni skadoi. Rifresko faqen dhe provo përsëri." };
  }

  const { count } = await supabaseAdmin
    .from("vehicles")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId);
  if ((count ?? 0) >= MAX_GUEST_VEHICLES) {
    return { error: "Konfirmo emailin para se të shtosh më shumë njoftime." };
  }

  if (!v.category || !v.brand?.trim() || !v.model?.trim() || !v.year || !v.price || !v.phone?.trim()) {
    return { error: "Plotëso fushat e detyrueshme." };
  }

  // Lejo vetëm foto nga dosja e këtij përdoruesi në bucket-in tonë
  const { data: { publicUrl: base } } = supabaseAdmin.storage.from(BUCKET).getPublicUrl(`${userId}/`);
  const images = (Array.isArray(v.images) ? v.images : [])
    .filter((u) => typeof u === "string" && u.startsWith(base))
    .slice(0, MAX_IMAGES);

  const str = (s: unknown, max = 200) => (typeof s === "string" ? s.slice(0, max) : "");
  const num = (n: unknown) => (Number.isFinite(Number(n)) ? Number(n) : 0);

  const { error } = await supabaseAdmin.from("vehicles").insert([{
    user_id:        userId,
    category:       str(v.category, 40),
    brand:          str(v.brand, 80).trim(),
    model:          str(v.model, 80).trim(),
    year:           num(v.year),
    km:             num(v.km),
    color:          str(v.color, 40),
    price:          num(v.price),
    fuel:           str(v.fuel, 40),
    transmission:   str(v.transmission, 40),
    city:           v.city ? str(v.city, 80) : null,
    tire_condition: v.tire_condition ? num(v.tire_condition) : null,
    exchange:       v.exchange ? str(v.exchange, 40) : null,
    hp:             num(v.hp),
    engine_cc:      num(v.engine_cc),
    consumption:    num(v.consumption),
    description:    v.description ? str(v.description, 5000) : null,
    doors:          v.doors ? num(v.doors) : null,
    phone:          v.phone ? str(v.phone, 40) : null,
    images,
  }]);

  if (error) return { error: "Gabim: " + error.message };
  return { error: null };
}
