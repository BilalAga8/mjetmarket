export const NEXT_COOKIE = "pas_hyrjes";

/** Lejon vetëm faqet e kursit, që linku i hyrjes të mos çojë dot në një faqe tjetër. */
export function safeNext(path: string | null | undefined): string | null {
  return path && /^\/akademia(\/[a-z0-9-]+)*$/.test(path) ? path : null;
}
