export type Level = 1 | 2 | 3; // fillestar, i mesëm, i avancuar
/** pyetja, përgjigjet, indeksi i së saktës, pse */
export type Q = [string, string[], number, string];
/** pjesa, ku dhe pse konsumohet, shenja, si kontrollohet */
export type Wear = [string, string, string, string];

export type Lesson = {
  id: string; t: string; level: Level; goal: string;
  how: string[]; wear: Wear[]; tools: string[]; safe: string;
  fixT: string; fix: string[]; caseQ: string; caseA: string; task: string; quiz: Q[];
};
export type Module = { id: string; t: string; en: string; d: string; models: [string, string][]; lessons: Lesson[] };

export const L = (
  id: string, t: string, level: Level, goal: string, how: string[], wear: Wear[], tools: string[], safe: string,
  fixT: string, fix: string[], caseQ: string, caseA: string, task: string, quiz: Q[],
): Lesson => ({ id, t, level, goal, how, wear, tools, safe, fixT, fix, caseQ, caseA, task, quiz });

/** I njëjti tekst në të dyja gjuhët e faqes. */
export type Both<X> = { sq: X; en: X };
