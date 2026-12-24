export type Currency = "EUR" | "ALL";

/** Formaton çmimin: "12 – 28€" ose "2.800 Lekë". */
export function formatPrice(from: number | null, to: number | null, currency?: string | null): string {
  const fmt = (n: number) =>
    currency === "ALL" ? String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") : String(n);
  const unit = currency === "ALL" ? " Lekë" : "€";
  if (from && to && from !== to) return `${fmt(from)} – ${fmt(to)}${unit}`;
  const one = from ?? to;
  return one ? `${fmt(one)}${unit}` : "Çmim me kërkesë";
}
