"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/lang";
import { T } from "@/lib/akademia/motori";
import { FLUID_CHECK, FLUID_PARTS, FLUID_QUIZ, STATES, T3, fluidState } from "@/lib/akademia/vaji";
import InterestButton from "./InterestButton";
import Quiz from "./Quiz";

type Part = keyof typeof FLUID_PARTS;
type Show = "both" | "oil" | "water";
type Engine = { paint: () => void; dolly: (f: number) => void; dispose: () => void };

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const OIL_ICON = "M2 9h4l3 3h6l5-4 2 1-4 9H7L5 13H2zM10 12V9H7M21.5 13s1.5 2 0 3";
const TEMP_ICON = "M12 3a2 2 0 0 0-2 2v8a4 4 0 1 0 4 0V5a2 2 0 0 0-2-2zM14 6h4M14 9h3M2 20c1.5 1.3 3 1.3 4.5 0M17.5 20c1.5 1.3 3 1.3 4.5 0";

export default function FluidLesson() {
  const { lang } = useLanguage();
  const t = { ...T[lang], ...T3[lang] };
  const other = lang === "sq" ? "en" : "sq";

  const [play, setPlay] = useState(false);
  const [show, setShow] = useState<Show>("both");
  const [oil, setOil] = useState(100);
  const [temp, setTemp] = useState(92);
  const [part, setPart] = useState<Part>("pan");
  const [status, setStatus] = useState<"load" | "ready" | "fail">("load");

  const view = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const engine = useRef<Engine | null>(null);
  const sim = useRef({ angle: 30, play: false, open: false, cyl: -1, part: "pan" as string, speed: 70, dirty: true, oil: 1, temp: 92, show: "both" as Show });

  useEffect(() => {
    let off = false;
    const box = view.current!;
    Promise.all([import("@/lib/akademia/engine"), import("@/lib/akademia/fluids")])
      .then(([{ createEngine }, { addFluids }]) => {
        if (off) return;
        engine.current = createEngine(box, sim.current, {
          onPart: (p) => { if (p in FLUID_PARTS) setPart(p as Part); },
          onTick: () => {},
          extend: addFluids,
          frame: { x: -0.85, half: 3.75, yaw: 0.22 },
        });
        setStatus("ready");
        setPlay(!reduced());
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
    Object.assign(sim.current, { play, part, show, temp, oil: oil / 100 });
    engine.current?.paint();
  }, [play, part, show, temp, oil, status]);

  const info = FLUID_PARTS[part];
  const now = STATES[fluidState(oil, temp)];
  const bad = "bad" in now;
  const lamps = [
    { label: t.lampOil, on: oil < 35, d: OIL_ICON },
    { label: t.lampTemp, on: temp >= 115, d: TEMP_ICON },
  ];

  return (
    <div className="bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-6">
        <Link href="/akademia" className="inline-flex items-center min-h-11 text-sm font-semibold text-green-700 hover:text-green-800">← {t.brand}</Link>
        <p className="text-sm text-gray-600 mb-2">{t.chap}</p>
        <div className="h-1.5 rounded bg-gray-200 max-w-md mb-4"><div className="h-1.5 w-3/10 rounded bg-green-500" /></div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">{t.title}</h1>
        <p className="text-gray-600 max-w-2xl leading-relaxed">{t.lead}</p>
      </div>

      <section ref={stage} className="bg-gray-900 text-white scroll-mt-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,1fr)_390px]">
          <div className="relative h-[min(48svh,440px)] min-h-80 lg:h-[min(74svh,640px)]">
            <div ref={view} className="absolute inset-0 cursor-grab active:cursor-grabbing [&>canvas]:block" />
            {status !== "ready" && <p className="absolute inset-0 grid place-items-center p-6 text-center text-gray-300">{status === "load" ? t.load : t.fail}</p>}
            <div className="absolute left-4 top-3 flex gap-2 pointer-events-none">
              {lamps.map((l) => (
                <span key={l.label} className={`flex items-center gap-1.5 h-11 px-3 rounded-xl border text-sm font-semibold ${l.on ? "bg-red-600 border-red-400 text-white" : "bg-gray-800 border-gray-700 text-gray-300"}`}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={l.d} /></svg>
                  {l.label}
                </span>
              ))}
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
            <label className="grid text-sm text-gray-300">
              <span className="flex justify-between">{t.level}<b className="text-white">{oil}%</b></span>
              <input type="range" min={0} max={100} value={oil} onChange={(e) => setOil(Number(e.target.value))} className="h-9 w-full accent-amber-400" />
            </label>
            <label className="grid text-sm text-gray-300">
              <span className="flex justify-between">{t.temp}<b className="text-white">{temp} °C</b></span>
              <input type="range" min={20} max={125} value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="h-9 w-full accent-red-400" />
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(["both", "oil", "water"] as const).map((k) => (
                <button key={k} onClick={() => setShow(k)} aria-pressed={show === k} className={`h-12.5 rounded-xl border text-[15px] font-bold ${show === k ? "bg-white border-white text-gray-900" : "border-gray-500"}`}>{t[k]}</button>
              ))}
              <button onClick={() => setPlay(!play)} className="h-12.5 rounded-xl bg-green-500 text-green-950 text-[15px] font-bold">{play ? t.stop : t.play}</button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-2xl font-extrabold tracking-tight mb-3">{t.tap}</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {(Object.keys(FLUID_PARTS) as Part[]).map((k) => (
            <button key={k} onClick={() => setPart(k)} aria-pressed={part === k} className={`min-h-11 px-3.5 rounded-xl border text-[15px] font-semibold ${part === k ? "bg-green-700 border-green-700 text-white" : "bg-white border-gray-300"}`}>{FLUID_PARTS[k][lang][0]}</button>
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
            {FLUID_CHECK.map((c) => (
              <li key={c.en[0]} className="max-w-xl text-gray-300 leading-relaxed"><strong className="block text-lg text-white">{c[lang][0]}</strong>{c[lang][1]}</li>
            ))}
          </ul>
        </div>
      </section>

      <Quiz questions={FLUID_QUIZ} label={t.show} onShow={(q) => { setPart(q.part as Part); setOil(q.oil); setTemp(q.temp); setShow("both"); setPlay(!reduced()); stage.current?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }); }} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-4 grid gap-4">
        <section className="rounded-2xl bg-gray-900 text-white p-6 grid gap-4">
          <p className="text-gray-300">{t.next} <strong className="text-white">{t.nextN}</strong>. {t.soon}</p>
          <InterestButton place="vaji" />
        </section>
        <Link href="/pjese-kembimi" className="grid place-items-center min-h-13 px-5 rounded-xl border border-gray-300 font-bold text-green-700 hover:bg-gray-50 text-center">{t.shop}</Link>
      </div>
    </div>
  );
}
