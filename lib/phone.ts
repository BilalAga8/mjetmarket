/** Numri për wa.me: pranon 069…, 69…, +355…, 00355… dhe numra të huaj me + ose 00. */
export function whatsappNumber(phone: string): string {
  const raw = phone.trim();
  const d = raw.replace(/\D/g, "");
  if (raw.startsWith("+")) return d;
  if (d.startsWith("00")) return d.slice(2);
  if (d.startsWith("0")) return "355" + d.slice(1);
  if (/^6\d{8}$/.test(d)) return "355" + d;
  return d;
}
