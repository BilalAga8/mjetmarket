"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/lang";
import { T } from "@/lib/akademia/motori";
import { ELECTRIC_CHECK, ELECTRIC_PARTS, ELECTRIC_QUIZ, ELECTRIC_STATES, JUMP, T5, electricState, volts } from "@/lib/akademia/bateria";
import InterestButton from "./InterestButton";
import Quiz from "./Quiz";

type Part = keyof typeof ELECTRIC_PARTS;
type Phase = "off" | "on" | "crank" | "run" | "nostart" | "died";
type Fault = "none" | "alternator" | "glow" | "starter";
type Engine = { paint: () => void; dolly: (f: number) => void; dispose: () => void };

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function ElectricLesson() {
  const { lang } = useLanguage();
  const t = { ...T[lang], ...T5[lang] };
  const other = lang === "sq" ? "en" : "sq";

  const [phase, setPhase] = useState<Phase>("off");
  const [charge, setCharge] = useState(100);
  const [fault, setFault] = useState<Fault>("none");
  const [part, setPart] = useState<Part>("battery");
  const [status, setStatus] = useState<"load" | "ready" | "fail">("load");

  const view = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const engine = useRef<Engine | null>(null);
  const sim = useRef({ angle: 30, play: false, open: false, cyl: -1, part: "battery" as string, speed: 0, dirty: true, phase: "off" as string, charge: 1, fault: "none" as Fault, noFire: true });

  useEffect(() => {
    let off = false;
    const box = view.current!;
    Promise.all([import("@/lib/akademia/engine"), import("@/lib/akademia/electric")])
      .then(([{ createEngine }, { addElectric }]) => {
        if (off) return;
        engine.current = createEngine(box, sim.current, {
          onPart: (p) => { if (p in ELECTRIC_PARTS) setPart(p as Part); },
          onTick: () => {},
          extend: addElectric,
          frame: { x: -1.0, half: 4.35, yaw: 0.12, y: 1.25, halfH: 3.2 },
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

  // Bateria e zbrazët ose motorino e prishur e lënë motorin pa u ndezur.
  const stage3d = phase === "nostart" || phase === "died" ? "on" : phase;
  useEffect(() => {
    Object.assign(sim.current, { phase: stage3d, part, fault, charge: charge / 100 });
    engine.current?.paint();
  }, [stage3d, part, fault, charge, status]);

  useEffect(() => {
    if (phase === "on") {
      const id = window.setTimeout(() => setPhase("crank"), 2600);
      return () => window.clearTimeout(id);
    }
    if (phase === "crank") {
      const fails = charge < 20 || fault === "starter";
      const id = window.setTimeout(() => setPhase(fails ? "nostart" : "run"), fails ? 2200 : fault === "glow" ? 5000 : charge < 45 ? 4000 : 2400);
      return () => window.clearTimeout(id);
    }
    if (phase === "run" && fault === "alternator" && charge <= 4) {
      const id = window.setTimeout(() => setPhase("died"), 300);
      return () => window.clearTimeout(id);
    }
    if (phase === "run") {
      const id = window.setInterval(() => setCharge((c) => (fault === "alternator" ? Math.max(0, c - 2) : Math.min(100, c + 1))), 300);
      return () => window.clearInterval(id);
    }
  }, [phase, fault, charge]);

  function choose(f: Fault) {
    setFault(f);
    setPhase("off");
  }

  const live = phase === "on" || phase === "crank" || phase === "run";
  const info = ELECTRIC_PARTS[part];
  const now = ELECTRIC_STATES[electricState(phase, charge, fault)];
  const bad = "bad" in now;

  return (
    <div className="bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-6">
        <Link href="/akademia" className="inline-flex items-center min-h-11 text-sm font-semibold text-green-700 hover:text-green-800">← {t.brand}</Link>
        <p className="text-sm text-gray-600 mb-2">{t.chap}</p>
        <div className="h-1.5 rounded bg-gray-200 max-w-md mb-4"><div className="h-1.5 w-5/10 rounded bg-green-500" /></div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">{t.title}</h1>
        <p className="text-gray-600 max-w-2xl leading-relaxed">{t.lead}</p>
      </div>

      <section ref={stage} className="bg-gray-900 text-white scroll-mt-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,1fr)_390px]">
          <div className="relative h-[min(48svh,440px)] min-h-80 lg:h-[min(74svh,640px)]">
            <div ref={view} className="absolute inset-0 cursor-grab active:cursor-grabbing [&>canvas]:block" />
            {status !== "ready" && <p className="absolute inset-0 grid place-items-center p-6 text-center text-gray-300">{status === "load" ? t.load : t.fail}</p>}
            <div className="absolute left-4 top-3 right-18 flex flex-wrap gap-1.5 sm:gap-2 pointer-events-none text-[13px] sm:text-sm">
              <p className="rounded-xl border border-gray-700 bg-gray-800 px-2 sm:px-3 py-2 text-gray-300">{t.volt} <b className="text-white">{volts(phase, charge, fault)} V</b></p>
              {([[t.lampBat, phase !== "off" && !(phase === "run" && fault !== "alternator"), "bg-red-600 border-red-400"], [t.lampGlow, phase === "on" && fault !== "glow", "bg-amber-600 border-amber-300"]] as const).map(([label, on, cls]) => (
                <p key={label} className={`rounded-xl border px-2 sm:px-3 py-2 font-semibold ${on ? cls : "bg-gray-800 border-gray-700 text-gray-300"}`}>{label}</p>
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
            <button onClick={() => setPhase(live ? "off" : "on")} className={`h-14 rounded-xl text-lg font-extrabold ${live ? "border border-gray-500" : "bg-green-500 text-green-950"}`}>{live ? t.turnoff : t.start}</button>
            <label className="grid text-sm text-gray-300">
              <span className="flex justify-between">{t.charge}<b className="text-white">{charge}%</b></span>
              <input type="range" min={0} max={100} value={charge} onChange={(e) => setCharge(Number(e.target.value))} className="h-9 w-full accent-green-500" />
            </label>
            <div>
              <p className="text-sm text-gray-300 mb-1.5">{t.fault}</p>
              <div className="grid grid-cols-2 gap-2">
                {(["none", "alternator", "glow", "starter"] as const).map((k) => (
                  <button key={k} onClick={() => choose(k)} aria-pressed={fault === k} className={`min-h-12 px-2 rounded-xl border text-[15px] font-bold ${fault === k ? (k === "none" ? "bg-white border-white text-gray-900" : "bg-red-600 border-red-400") : "border-gray-500"}`}>{t[k]}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-2xl font-extrabold tracking-tight mb-3">{t.tap}</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {(Object.keys(ELECTRIC_PARTS) as Part[]).map((k) => (
            <button key={k} onClick={() => setPart(k)} aria-pressed={part === k} className={`min-h-11 px-3.5 rounded-xl border text-[15px] font-semibold ${part === k ? "bg-green-700 border-green-700 text-white" : "bg-white border-gray-300"}`}>{ELECTRIC_PARTS[k][lang][0]}</button>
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
            {ELECTRIC_CHECK.map((c) => (
              <li key={c.en[0]} className="max-w-xl text-gray-300 leading-relaxed"><strong className="block text-lg text-white">{c[lang][0]}</strong>{c[lang][1]}</li>
            ))}
          </ul>
          <h2 className="text-3xl font-extrabold tracking-tight mt-12 mb-5 text-balance">{t.jumpT}</h2>
          <ol className="grid gap-3 max-w-3xl text-gray-200 leading-relaxed">
            {JUMP[lang].map((step, i) => (
              <li key={step} className="flex gap-4"><b className="w-6 shrink-0 text-xl leading-7 text-green-400">{i + 1}</b><span>{step}</span></li>
            ))}
          </ol>
          <p className="mt-5 max-w-3xl rounded-xl bg-red-900 p-4 leading-relaxed">{t.jumpN}</p>
        </div>
      </section>

      <Quiz questions={ELECTRIC_QUIZ} label={t.show} onShow={(q) => { setPart(q.part as Part); setCharge(q.charge); choose(q.fault as Fault); stage.current?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }); }} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-4 grid gap-4">
        <section className="rounded-2xl bg-gray-900 text-white p-6 grid gap-4">
          <p className="text-gray-300">{t.next} <strong className="text-white">{t.nextN}</strong>. {t.soon}</p>
          <InterestButton place="bateria" />
        </section>
        <Link href="/pjese-kembimi" className="grid place-items-center min-h-13 px-5 rounded-xl border border-gray-300 font-bold text-green-700 hover:bg-gray-50 text-center">{t.shop}</Link>
      </div>
    </div>
  );
}
