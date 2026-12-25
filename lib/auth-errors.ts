type AuthErr = { code?: string; message?: string } | null | undefined;

/** Supabase nuk e dërgoi dot emailin e konfirmimit. */
export const isEmailSendError = (e: AuthErr) =>
  !!e && (e.code === "over_email_send_rate_limit" || e.code === "email_address_not_authorized" ||
    /rate limit|only request this after|not authorized|sending confirmation/i.test(e.message ?? ""));

export const isUnconfirmed = (e: AuthErr) =>
  !!e && (e.code === "email_not_confirmed" || /not confirmed/i.test(e.message ?? ""));

export function authErrorText(e: AuthErr): string {
  if (e?.code === "user_already_exists" || /already registered/i.test(e?.message ?? "")) return "Ky email ka tashmë llogari.";
  if (e?.code === "weak_password") return "Fjalëkalimi është shumë i dobët. Zgjidh një më të fortë.";
  if (e?.code === "email_address_invalid" || /invalid/i.test(e?.message ?? "")) return "Emaili nuk është i saktë.";
  return "Regjistrimi dështoi. Provo përsëri pas pak.";
}
