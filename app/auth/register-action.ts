"use server";

import { supabaseAdmin } from "@/lib/supabase-admin";

// Përdoret vetëm kur Supabase nuk e dërgon dot emailin e konfirmimit (kufiri i emaileve).
// Llogaria krijohet E PAKONFIRMUAR: emaili duhet konfirmuar para hyrjes së parë.
const MAX_PER_HOUR = 30;

type Meta = { emri: string; mbiemri: string; telefoni: string };
type Result = { userId: string | null; exists?: boolean; error: string | null };

export async function registerWithoutEmail(email: string, password: string, meta: Meta): Promise<Result> {
  if (typeof email !== "string" || typeof password !== "string") return { userId: null, error: "Të dhëna të pavlefshme." };
  const clean = email.trim().toLowerCase();
  if (clean.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return { userId: null, error: "Emaili nuk është i saktë." };
  if (password.length < 8 || password.length > 72) return { userId: null, error: "Fjalëkalimi duhet të ketë 8 deri në 72 karaktere." };

  // Mbrojtje nga regjistrimet automatike
  const { data: recent, error: listError } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 200 });
  if (listError) return { userId: null, error: "Regjistrimi dështoi. Provo përsëri pas pak." };
  const hourAgo = Date.now() - 60 * 60 * 1000;
  if (recent.users.filter((u) => Date.parse(u.created_at) > hourAgo).length >= MAX_PER_HOUR) {
    return { userId: null, error: "Ka shumë regjistrime për momentin. Provo përsëri pas një ore." };
  }

  const s = (v: unknown) => (typeof v === "string" ? v.trim().slice(0, 80) : "");
  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email: clean,
    password,
    email_confirm: false,
    user_metadata: { emri: s(meta?.emri), mbiemri: s(meta?.mbiemri), telefoni: s(meta?.telefoni) },
  });
  if (error || !data.user) {
    if (error?.code === "email_exists" || /already/i.test(error?.message ?? "")) {
      return { userId: null, exists: true, error: "Ky email ka tashmë llogari. Përdor \"Kam llogari\"." };
    }
    return { userId: null, error: "Regjistrimi dështoi. Provo përsëri." };
  }
  return { userId: data.user.id, error: null };
}
