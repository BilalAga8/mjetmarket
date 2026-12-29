import type { Lang } from "@/lib/lang";

/** Mësimet janë vetëm shqip, ndaj edhe titujt e kursit mbeten shqip, që gjuhët të mos përzihen. */
export const COURSE_LANG = "sq" as Lang;

export const MAIN = "inline-flex items-center justify-center min-h-13 px-6 rounded-xl bg-green-700 hover:bg-green-800 text-white font-bold transition-colors disabled:opacity-50";
export const SIDE = "inline-flex items-center justify-center min-h-13 px-6 rounded-xl border border-gray-300 hover:bg-gray-50 font-bold text-gray-900 transition-colors";

export const K = {
  sq: {
    level: ["", "Fillestar", "I mesëm", "I avancuar"], module: "Moduli", lesson: "Mësimi", of: "nga", all: "Të gjitha modulet", only: "",
    goal: "Çfarë do të mësosh", how: "Si punon", wear: "Çfarë konsumohet dhe si kontrollohet", why: "Pse", sign: "Shenja", check: "Kontrolli",
    tools: "Veglat", safe: "Siguria", fix: "Riparimi hap pas hapi", kase: "Rast nga punishtja", think: "Mendoje vetë, pastaj hape përgjigjen.", show: "Shiko përgjigjen",
    task: "Detyra praktike", quiz: "Provo veten", yes: "Saktë!", no: "Jo.", done: "E mbarova mësimin", isDone: "Mësimi u krye", saving: "Po ruhet…", err: "Nuk u ruajt. Kontrollo internetin dhe provo përsëri.",
    next: "Mësimi tjetër", exam: "Provimi i modulit", examP: "Pyetje të përziera nga të gjitha mësimet e modulit. Kalohet me 80%. Mund ta përsërisësh sa herë të duash.", start: "Fillo provimin", q: "Pyetja", fwd: "Vazhdo", res: "Shiko rezultatin",
    pass: "E kalove provimin", fail: "Nuk e kalove ende", again: "Provoje përsëri", review: "Pyetjet që duhen rishikuar", nextM: "Moduli tjetër", cert: "Certifikata", models: "Shikoje në 3D", passed: "Provimi u kalua",
    note: "Material mësimor. Vlerat janë orientuese: para çdo riparimi përdor manualin e asaj makine. Punët te frenat, drejtimi, airbag-ët dhe tensioni i lartë kërkojnë mbikëqyrjen e një profesionisti.",
  },
  en: {
    level: ["", "Beginner", "Intermediate", "Advanced"], module: "Module", lesson: "Lesson", of: "of", all: "All modules", only: "The lessons are in Albanian for now.",
    goal: "What you will learn", how: "How it works", wear: "What wears out and how to check it", why: "Why", sign: "Sign", check: "Check",
    tools: "Tools", safe: "Safety", fix: "Repair, step by step", kase: "A case from the workshop", think: "Think it through, then open the answer.", show: "See the answer",
    task: "Practical task", quiz: "Test yourself", yes: "Correct!", no: "No.", done: "I finished this lesson", isDone: "Lesson done", saving: "Saving…", err: "It was not saved. Check your connection and try again.",
    next: "Next lesson", exam: "Module exam", examP: "Mixed questions from every lesson in the module. You pass with 80%. You can repeat it as often as you like.", start: "Start the exam", q: "Question", fwd: "Continue", res: "See the result",
    pass: "You passed the exam", fail: "Not passed yet", again: "Try again", review: "Questions to review", nextM: "Next module", cert: "Certificate", models: "See it in 3D", passed: "Exam passed",
    note: "Learning material. Figures are a guide: before any repair use that car's manual. Work on brakes, steering, airbags and high voltage needs a professional's supervision.",
  },
};
