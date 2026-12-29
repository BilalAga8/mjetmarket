import { m1 } from "./m1"; import { m2 } from "./m2"; import { m3 } from "./m3"; import { m4 } from "./m4";
import { m5 } from "./m5"; import { m6 } from "./m6"; import { m7 } from "./m7"; import { m8 } from "./m8";
import { m9 } from "./m9"; import { m10 } from "./m10"; import { m11 } from "./m11";
import type { Module } from "./types";

// Përmban të gjitha mësimet: importohet vetëm nga komponentët e serverit.
export const MODULES: Module[] = [m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11];
export const getModule = (id: string) => MODULES.find((m) => m.id === id);

/** Vetëm titujt, për faqen publike të Akademisë. */
export type Outline = { id: string; t: string; en: string; d: string; lessons: { id: string; t: string; level: number }[] };
export const outline = (): Outline[] => MODULES.map(({ id, t, en, d, lessons }) => ({ id, t, en, d, lessons: lessons.map((l) => ({ id: l.id, t: l.t, level: l.level })) }));
