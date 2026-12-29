"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ModelLangSwitch, { useModelLang } from "./ModelLang";
import { T } from "@/lib/akademia/motori";
import { CARS, CHECK_QUIZ, LIST, POINTS, T10 } from "@/lib/akademia/kontrolli";
import Quiz from "./Quiz";

type Point = keyof typeof POINTS;
type Choice = "buy" | "deal" | "leave";
type Engine = { paint: () => void; dolly: (f: number) => void; dispose: () => void };

const KEYS = Object.keys(POINTS) as Point[];
const LEVEL = ["ok", "fix", "bad"] as const;
const DOT = ["bg-green-400 text-green-950", "bg-amber-400 text-amber-950", "bg-red-400 text-red-950"];
const STORE = "akademia-lista";
const TOTAL = LIST.reduce((n, g) => n + g.items.length, 0);
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Lista me kutiza; shenjat ruhen vetëm në këtë pajisje. */
function Checklist() {
  const { lang } = useModelLang();
  const t = T10[lang];
  const [on, setOn] = useState<string[]>([]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const saved: unknown = JSON.parse(localStorage.getItem(STORE) ?? "[]");
        if (Array.isArray(saved)) setOn(saved.filter((x) => typeof x === "string"));
      } catch { /* pa ruajtje, lista punon njësoj */ }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  function save(next: string[]) {
    setOn(next);
    try { localStorage.setItem(STORE, JSON.stringify(next)); } catch { /* pa ruajtje, lista punon njësoj */ }
  }

  return (
    <section id="lista" className="scroll-mt-20 max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h2 className="text-3xl font-extrabold tracking-tight mb-2 text-balance">{t.listT}</h2>
      <p className="text-gray-600 max-w-2xl leading-relaxed mb-4">{t.listN}</p>
      <div className="sticky top-16 z-10 bg-white py-3 flex items-center gap-4">
        <p className="font-bold tabular-nums" aria-live="polite">{on.length} {t.of} {TOTAL}</p>
        <div className="flex-1 h-2 rounded bg-gray-200"><div className="h-2 rounded bg-green-500" style={{ width: `${(on.length / TOTAL) * 100}%` }} /></div>
        <button onClick={() => save([])} disabled={!on.length} className="min-h-11 text-sm font-semibold text-green-700 disabled:text-gray-500">{t.reset}</button>
      </div>
      <div className="grid md:grid-cols-2 gap-x-12 gap-y-8 mt-3">
        {LIST.map((g) => (
          <fieldset key={g.en}>
            <legend className="text-lg font-bold mb-1">{g[lang]}</legend>
            {g.items.map((c) => (
              <label key={c.id} className="flex gap-3 items-center min-h-12 py-1.5 border-b border-gray-100 leading-snug cursor-pointer">
                <input type="checkbox" checked={on.includes(c.id)} onChange={(e) => save(e.target.checked ? [...on, c.id] : on.filter((x) => x !== c.id))} className="w-6 h-6 shrink-0 accent-green-700" />
                <span className={on.includes(c.id) ? "text-gray-500" : ""}>{c[lang]}</span>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
    </section>
  );
}

export default function InspectLesson() {
  const { lang } = useModelLang();
  const t = { ...T[lang], ...T10[lang] };

  const [n, setN] = useState(0);
  const [seen, setSeen] = useState<Point[]>([]);
  const [point, setPoint] = useState<Point | null>(null);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [status, setStatus] = useState<"load" | "ready" | "fail">("load");

  const view = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const engine = useRef<Engine | null>(null);
  const sim = useRef({ play: false, inside: false, steer: 0, part: "", dirty: true, color: CARS[0].color, mark: "", marks: {} as Record<string, string> });

  function check(k: Point) {
    setPoint(k);
    setSeen((s) => (s.includes(k) ? s : [...s, k]));
  }
  function open(i: number) {
    setN(i);
    setSeen([]);
    setPoint(null);
    setChoice(null);
  }

  useEffect(() => {
    let off = false;
    const box = view.current!;
    import("@/lib/akademia/carEngine")
      .then(({ createCar }) => {
        if (off) return;
        engine.current = createCar(box, sim.current, { onPart: () => {}, onMark: (k) => check(k as Point), points: POINTS });
        setStatus("ready");
      })
      .catch((err) => {
        console.error(err);
        if (!off) setStatus("fail");
      });
    return () => {
      off = true;
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);

  const car = CARS[n];
  useEffect(() => {
    const c = CARS[n];
    const part = point ? POINTS[point].part : "";
    Object.assign(sim.current, {
      part, color: c.color, mark: point ?? "", inside: part !== "" && part !== "tyres",
      marks: Object.fromEntries(seen.map((k) => [k, LEVEL[c.points[k].v]])),
    });
    engine.current?.paint();
  }, [n, seen, point, status]);

  const money = (v: number) => `${String(v).replace(/\B(?=(\d{3})+$)/g, lang === "sq" ? "." : ",")} €`;
  const cost = seen.reduce((s, k) => s + (car.points[k].cost ?? 0), 0);
  const hit = point ? car.points[point] : null;
  const missed = KEYS.filter((k) => !seen.includes(k) && car.points[k].v > 0);
  const right = choice === car.right;

  return (
    <div className="bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-6">
        <Link href="/akademia" className="inline-flex items-center min-h-11 text-sm font-semibold text-green-700 hover:text-green-800">← {t.brand}</Link>
        <p className="text-sm text-gray-600 mb-2">{t.chap}</p>
        <div className="h-1.5 rounded bg-gray-200 max-w-md mb-4"><div className="h-1.5 w-full rounded bg-green-500" /></div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">{t.title}</h1>
        <p className="text-gray-600 max-w-2xl leading-relaxed">{t.lead}</p>
      </div>

      <section ref={stage} className="bg-gray-900 text-white scroll-mt-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,1fr)_390px]">
          <div className="relative h-[min(44svh,420px)] min-h-76 lg:h-[min(78svh,680px)]">
            <div ref={view} className="absolute inset-0 cursor-grab active:cursor-grabbing [&>canvas]:block" />
            {status !== "ready" && <p className="absolute inset-0 grid place-items-center p-6 text-center text-gray-300">{status === "load" ? t.load : t.fail}</p>}
            <div className="absolute left-4 top-3 right-4 grid grid-cols-3 gap-2 sm:max-w-sm" role="group" aria-label={t.car}>
              {CARS.map((c, i) => <button key={c.id} onClick={() => open(i)} aria-pressed={n === i} className={`h-11 rounded-xl border text-sm font-bold ${n === i ? "bg-white border-white text-gray-900" : "bg-gray-800 border-gray-600"}`}>{t.car} {c.id}</button>)}
            </div>
            <div className="absolute right-4 bottom-3 flex gap-2">
              {([[0.8, "+", t.zin], [1.25, "−", t.zout]] as const).map(([f, sign, label]) => (
                <button key={sign} aria-label={label} onClick={() => engine.current?.dolly(f)} className="w-11 h-11 rounded-xl border border-gray-600 bg-gray-800 text-2xl leading-none">{sign}</button>
              ))}
            </div>
          </div>

          <div className="px-5 pt-3 pb-6 grid gap-3 content-center">
            <ModelLangSwitch />
            <div>
              <p className="flex justify-between items-baseline gap-3"><b className="text-lg">{car[lang][0]}</b><b className="text-2xl">{money(car.price)}</b></p>
              <p className="text-[15px] text-gray-300">{car[lang][1]}</p>
            </div>
            <div aria-live="polite" className={`rounded-xl p-4 min-h-33 ${hit?.v === 2 ? "bg-red-900" : hit?.v === 1 ? "bg-amber-900" : "bg-gray-800"}`}>
              {point && hit ? (
                <>
                  <h2 className="text-lg font-extrabold mb-1">{POINTS[point][lang]}</h2>
                  <p className="text-[15px] leading-relaxed text-gray-200">{hit[lang]}{hit.cost ? <b className="text-white"> {money(hit.cost)}</b> : null}</p>
                  {POINTS[point].href && <Link href={POINTS[point].href} className="inline-flex items-center min-h-11 -mb-2 text-sm font-semibold underline underline-offset-4">{t.review}</Link>}
                </>
              ) : <p className="text-[15px] leading-relaxed text-gray-200">{t.tapHint}</p>}
            </div>
            <div className="grid grid-cols-5 gap-2" role="group" aria-label={t.done}>
              {KEYS.map((k, i) => (
                <button key={k} onClick={() => check(k)} aria-label={`${i + 1}. ${POINTS[k][lang]}`} aria-pressed={point === k} className={`h-12 rounded-xl text-lg font-extrabold ${seen.includes(k) ? DOT[car.points[k].v] : "bg-gray-700 text-white"} ${point === k ? "outline-2 outline-offset-2 outline-white" : ""}`}>{i + 1}</button>
              ))}
            </div>
            <p className="flex justify-between text-sm text-gray-300"><span>{t.done} <b className="text-white">{seen.length} {t.of} {KEYS.length}</b></span><span>{t.found} <b className="text-white">{money(cost)}</b></span></p>
            {choice ? (
              <div aria-live="polite" className={`rounded-xl p-4 ${right ? "bg-green-800" : "bg-red-900"}`}>
                <h2 className="text-lg font-extrabold mb-1">{right ? t.yes : t.no} {t[car.right]}.</h2>
                <p className="text-[15px] leading-relaxed">{car.why[lang]}</p>
                {missed.length > 0 && <p className="text-[15px] leading-relaxed mt-2">{t.missed}: <b>{missed.map((k) => POINTS[k][lang]).join(", ")}</b>.</p>}
                <button onClick={() => (right && n < CARS.length - 1 ? open(n + 1) : right ? document.getElementById("lista")?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }) : setChoice(null))} className="mt-3 min-h-12 w-full rounded-xl bg-white font-bold text-gray-900">{right ? (n < CARS.length - 1 ? t.nextCar : t.listT) : t.again}</button>
              </div>
            ) : (
              <>
                <p className="text-sm text-gray-300 -mb-1">{t.decide}</p>
                <div className="grid grid-cols-3 gap-2" role="group" aria-label={t.decide}>
                  {(["buy", "deal", "leave"] as const).map((k) => <button key={k} onClick={() => setChoice(k)} disabled={seen.length < 5} className="min-h-13 px-1 rounded-xl bg-green-500 text-green-950 text-[15px] leading-tight font-bold disabled:bg-gray-700 disabled:text-gray-300">{t[k]}</button>)}
                </div>
              </>
            )}
          </div>
        </div>
      </section>
      <p className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 text-sm text-gray-600">{t.note}</p>

      <Checklist />

      <div className="border-t border-gray-200">
        <Quiz questions={CHECK_QUIZ} label={t.show} onShow={(q) => { open(q.car); check(q.part as Point); stage.current?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }); }} />
      </div>

      <section className="bg-gray-900 text-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 grid gap-4">
          <h2 className="text-3xl font-extrabold tracking-tight text-balance">{t.endT}</h2>
          <p className="text-gray-300 leading-relaxed">{t.endP}</p>
          <Link href="/kerko" className="grid place-items-center min-h-13 px-5 rounded-xl bg-green-500 hover:bg-green-400 font-bold text-green-950 text-center">{t.find}</Link>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/kontrollo" className="grid place-items-center min-h-13 px-3 rounded-xl border border-gray-500 font-bold text-center">{t.vin}</Link>
            <Link href="/akademia#kursi" className="grid place-items-center min-h-13 px-3 rounded-xl border border-gray-500 font-bold text-center">{t.all}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
