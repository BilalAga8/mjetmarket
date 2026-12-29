import { m1 } from "./m1"; import { m2 } from "./m2"; import { m3 } from "./m3"; import { m4 } from "./m4";
import { m5 } from "./m5"; import { m6 } from "./m6"; import { m7 } from "./m7"; import { m8 } from "./m8";
import { m9 } from "./m9"; import { m10 } from "./m10"; import { m11 } from "./m11";
import { A } from "./en/a"; import { B } from "./en/b"; import { C } from "./en/c";
import { MODULES_EN } from "./en/modules";
import type { Both, Lesson, Module, Q } from "./types";

// Përmban të gjitha mësimet: importohet vetëm nga komponentët e serverit.
export const MODULES: Module[] = [m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11];
export const getModule = (id: string) => MODULES.find((m) => m.id === id);

const EN = { ...A, ...B, ...C };

/** Mësimi në të dyja gjuhët. Niveli dhe përgjigjja e saktë vijnë gjithmonë nga shqipja. */
export function both(l: Lesson): Both<Lesson> {
  const e = EN[l.id];
  return { sq: l, en: { ...l, ...e, quiz: e.quiz.map(([q, options, why], i): Q => [q, options, l.quiz[i][2], why]) } };
}
export const title = (l: Lesson): Both<string> => ({ sq: l.t, en: EN[l.id].t });
export const moduleTitle = (m: Module): Both<string> => ({ sq: m.t, en: m.en });
export type ModelLink = { href: string; name: Both<string> };
export const models = (m: Module): ModelLink[] => m.models.map(([sq, href], i) => ({ href, name: { sq, en: MODULES_EN[m.id].models[i] } }));

/** Vetëm titujt, për faqen publike të Akademisë. */
export type Outline = { id: string; t: Both<string>; d: Both<string>; lessons: { id: string; t: Both<string>; level: number }[] };
export const outline = (): Outline[] => MODULES.map((m) => ({
  id: m.id, t: moduleTitle(m), d: { sq: m.d, en: MODULES_EN[m.id].d }, lessons: m.lessons.map((l) => ({ id: l.id, t: title(l), level: l.level })),
}));
