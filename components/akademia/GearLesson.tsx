"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/lang";
import { T } from "@/lib/akademia/motori";
import { GEAR_CHECK, GEAR_PARTS, GEAR_QUIZ, GEAR_STATES, T6, gearState } from "@/lib/akademia/kambio";
import InterestButton from "./InterestButton";
import Quiz from "./Quiz";

type Part = keyof typeof GEAR_PARTS;
type Gear = "N" | "1" | "2" | "3" | "4" | "5" | "R";
type Engine = { paint: () => void; dolly: (f: number) => void; dispose: () => void };

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function GearLesson() {
  const { lang } = useLanguage();
  const t = { ...T[lang], ...T6[lang] };
  const other = lang === "sq" ? "en" : "sq";

  const [gear, setGear] = useState<Gear>("N");
  const [gas, setGas] = useState(30);
  const [auto, setAuto] = useState(true);
  const [pedal, setPedal] = useState(false);
  const [worn, setWorn] = useState(false);
  const [grind, setGrind] = useState("");
  const [live, setLive] = useState({ rpm: 850, kmh: 0, stalled: false, slip: 0 });
  const [part, setPart] = useState<Part>("disc");
  const [status, setStatus] = useState<"load" | "ready" | "fail">("load");

  const view = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const engine = useRef<Engine | null>(null);
  const timers = useRef<number[]>([]);
  const sim = useRef({ play: true, pedal: 0, gear: "N" as string, gas: 0.3, worn: false, reset: false, grind: 0, part: "disc" as string, dirty: true });

  useEffect(() => {
    let off = false;
    const box = view.current!;
    import("@/lib/akademia/gearbox")
      .then(({ createGearbox }) => {
        if (off) return;
        engine.current = createGearbox(box, sim.current, {
          onPart: (p) => setPart(p as Part),
          onTick: (n) => setLive((o) => (o.rpm === n.rpm && o.kmh === n.kmh && o.stalled === n.stalled ? o : n)),
        });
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

  useEffect(() => {
    Object.assign(sim.current, { part, gear, worn, gas: gas / 100, pedal: pedal ? 1 : 0 });
    engine.current?.paint();
  }, [part, gear, worn, gas, pedal, status]);

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  function later(ms: number, run: () => void) {
    timers.current.push(window.setTimeout(run, ms));
  }

  function shift(g: Gear) {
    if (g === gear) return;
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setGrind("");
    const wrongWay = g === "R" ? live.kmh > 4 : g !== "N" && live.kmh < -4;
    if (wrongWay) {
      setGrind("moving");
      later(3500, () => setGrind(""));
    } else if (auto) {
      setPedal(true);
      later(550, () => { if (live.stalled) sim.current.reset = true; setGear(g); });
      later(1050, () => setPedal(false));
    } else if (pedal || g === "N") {
      setGear(g);
    } else {
      sim.current.grind = 0.9;
      setGrind("grind");
      later(2600, () => setGrind(""));
    }
  }

  function restart() {
    sim.current.reset = true;
    setPedal(false);
    setGear("N");
  }

  const info = GEAR_PARTS[part];
  const now = GEAR_STATES[gearState({ ...live, grind, pedal, gear, worn, gas })];
  const bad = "bad" in now;

  return (
    <div className="bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-6">
        <Link href="/akademia" className="inline-flex items-center min-h-11 text-sm font-semibold text-green-700 hover:text-green-800">← {t.brand}</Link>
        <p className="text-sm text-gray-600 mb-2">{t.chap}</p>
        <div className="h-1.5 rounded bg-gray-200 max-w-md mb-4"><div className="h-1.5 w-6/10 rounded bg-green-500" /></div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">{t.title}</h1>
        <p className="text-gray-600 max-w-2xl leading-relaxed">{t.lead}</p>
      </div>

      <section ref={stage} className="bg-gray-900 text-white scroll-mt-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,1fr)_390px]">
          <div className="relative h-[min(48svh,440px)] min-h-80 lg:h-[min(74svh,640px)]">
            <div ref={view} className="absolute inset-0 cursor-grab active:cursor-grabbing [&>canvas]:block" />
            {status !== "ready" && <p className="absolute inset-0 grid place-items-center p-6 text-center text-gray-300">{status === "load" ? t.load : t.fail}</p>}
            <div className="absolute left-4 top-3 right-18 flex flex-wrap gap-1.5 sm:gap-2 pointer-events-none text-[13px] sm:text-sm text-gray-300">
              <p className="rounded-xl border border-gray-700 bg-gray-800 px-3 py-2"><b className="text-white">{live.rpm}</b> rpm</p>
              <p className="rounded-xl border border-gray-700 bg-gray-800 px-3 py-2"><b className="text-white">{Math.abs(live.kmh)}</b> km/h</p>
              <p className="rounded-xl border border-gray-700 bg-gray-800 px-3 py-2">{t.gear} <b className="text-white">{gear}</b></p>
            </div>
            <p className="absolute left-5 bottom-3 text-lg font-bold pointer-events-none">{info[lang][0]}</p>
            <div className="absolute right-4 top-3 grid gap-2">
              {([[0.8, "+", t.zin], [1.25, "−", t.zout]] as const).map(([f, sign, label]) => (
                <button key={sign} aria-label={label} onClick={() => engine.current?.dolly(f)} className="w-11 h-11 rounded-xl border border-gray-600 bg-gray-800 text-2xl leading-none">{sign}</button>
              ))}
            </div>
          </div>

          <div className="px-5 pt-1 pb-6 grid gap-3 content-center">
            <div aria-live="polite" className={`rounded-xl p-4 min-h-37 ${bad ? "bg-red-900" : "bg-gray-800"}`}>
              <h2 className="text-lg font-extrabold mb-1">{now[lang][0]}</h2>
              <p className="text-[15px] leading-relaxed text-gray-200">{now[lang][1]}</p>
            </div>
            {live.stalled && <button onClick={restart} className="h-13 rounded-xl bg-green-500 text-green-950 text-lg font-extrabold">{t.restart}</button>}
            <div className="grid grid-cols-4 gap-2">
              {(["1", "3", "5", "N", "2", "4", "R"] as const).map((g) => (
                <button key={g} onClick={() => shift(g)} aria-pressed={gear === g} aria-label={`${t.gear} ${g}`} className={`h-13 rounded-xl border text-xl font-extrabold ${g === "N" ? "row-span-2 h-full" : ""} ${gear === g ? "bg-amber-500 border-amber-300 text-gray-950" : "border-gray-500"}`}>{g}</button>
              ))}
            </div>
            <label className="grid text-sm text-gray-300">
              <span className="flex justify-between">{t.gas}<b className="text-white">{gas}%</b></span>
              <input type="range" min={0} max={100} value={gas} onChange={(e) => setGas(Number(e.target.value))} className="h-9 w-full accent-green-500" />
            </label>
            <div className="grid grid-cols-2 gap-2 text-[15px] font-bold">
              <button onClick={() => { setAuto(!auto); setPedal(false); }} aria-pressed={!auto} className="min-h-12 px-2 rounded-xl border border-gray-500">{auto ? t.auto : t.manual}</button>
              <button onClick={() => setWorn(!worn)} aria-pressed={worn} className={`min-h-12 px-2 rounded-xl border ${worn ? "bg-red-600 border-red-400" : "border-gray-500"}`}>{worn ? t.worn : t.ok}</button>
            </div>
            {!auto && <button onClick={() => setPedal(!pedal)} aria-pressed={pedal} className={`h-14 rounded-xl text-lg font-extrabold ${pedal ? "bg-white text-gray-900" : "bg-green-500 text-green-950"}`}>{pedal ? t.release : t.press}</button>}
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-2xl font-extrabold tracking-tight mb-3">{t.tap}</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {(Object.keys(GEAR_PARTS) as Part[]).map((k) => (
            <button key={k} onClick={() => setPart(k)} aria-pressed={part === k} className={`min-h-11 px-3.5 rounded-xl border text-[15px] font-semibold ${part === k ? "bg-green-700 border-green-700 text-white" : "bg-white border-gray-300"}`}>{GEAR_PARTS[k][lang][0]}</button>
          ))}
        </div>
        <div aria-live="polite" className="bg-green-50 rounded-2xl p-5 grid gap-2 content-start min-h-52 text-gray-700 leading-relaxed">
          <h3 className="text-xl font-bold text-gray-900">{info[lang][0]} <span className="font-normal text-gray-600">/ {info[other][0]}</span></h3>
          <p>{info[lang][1]}</p>
          <p><strong className="text-gray-900">{t.buy}</strong> {info[lang][2]}</p>
        </div>
        <p className="text-sm text-gray-600 mt-5">{t.note}</p>
      </div>

      <section className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <h2 className="text-3xl font-extrabold tracking-tight mb-5 text-balance">{t.checkT}</h2>
          <ul className="grid md:grid-cols-2 gap-x-10 gap-y-5">
            {GEAR_CHECK.map((c) => (
              <li key={c.en[0]} className="max-w-xl text-gray-300 leading-relaxed"><strong className="block text-lg text-white">{c[lang][0]}</strong>{c[lang][1]}</li>
            ))}
          </ul>
        </div>
      </section>

      <Quiz questions={GEAR_QUIZ} label={t.show} onShow={(q) => { setPart(q.part as Part); setAuto(true); setWorn(q.worn); setGas(q.gas); if (live.stalled) sim.current.reset = true; setGear(q.gear as Gear); stage.current?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }); }} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-4 grid gap-4">
        <section className="rounded-2xl bg-gray-900 text-white p-6 grid gap-4">
          <p className="text-gray-300">{t.next} <strong className="text-white">{t.nextN}</strong>. {t.soon}</p>
          <InterestButton place="kambio" />
        </section>
        <Link href="/pjese-kembimi" className="grid place-items-center min-h-13 px-5 rounded-xl border border-gray-300 font-bold text-green-700 hover:bg-gray-50 text-center">{t.shop}</Link>
      </div>
    </div>
  );
}
