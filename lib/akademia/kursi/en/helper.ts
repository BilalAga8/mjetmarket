import type { Wear } from "../types";

/** Përkthimi i një mësimi. Niveli dhe përgjigjja e saktë merren nga versioni shqip. */
export type LessonEn = {
  t: string; goal: string; how: string[]; wear: Wear[]; tools: string[]; safe: string;
  fixT: string; fix: string[]; caseQ: string; caseA: string; task: string; quiz: [string, string[], string][];
};
export const E = (
  t: string, goal: string, how: string[], wear: Wear[], tools: string[], safe: string,
  fixT: string, fix: string[], caseQ: string, caseA: string, task: string, quiz: [string, string[], string][],
): LessonEn => ({ t, goal, how, wear, tools, safe, fixT, fix, caseQ, caseA, task, quiz });
