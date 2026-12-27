"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/lang";
import { T } from "@/lib/akademia/motori";
import { FUEL_CHECK, FUEL_PARTS, FUEL_QUIZ, FUEL_STATES, T4, boostBar, fuelState } from "@/lib/akademia/karburanti";
import InterestButton from "./InterestButton";
import Quiz from "./Quiz";

type Part = keyof typeof FUEL_PARTS;
type Show = "both" | "fuel" | "air";
type Fault = "none" | "filter" | "hose";
type Engine = { paint: () => void; dolly: (f: number) => void; dispose: () => void };

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function FuelLesson() {
  const { lang } = useLanguage();
  const t = { ...T[lang], ...T4[lang] };
  const other = lang === "sq" ? "en" : "sq";

  const [play, setPlay] = useState(false);
  const [show, setShow] = useState<Show>("both");
  const [gas, setGas] = useState(45);
  const [fault, setFault] = useState<Fault>("none");
  const [part, setPart] = useState<Part>("turbo");
  const [status, setStatus] = useState<"load" | "ready" | "fail">("load");

  const view = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const engine = useRef<Engine | null>(null);
  const sim = useRef({ angle: 30, play: false, open: false, cyl: -1, part: "turbo" as string, speed: 90, dirty: true, gas: 0.45, fault: "none" as Fault, show: "both" as Show });

  useEffect(() => {
    let off = false;
    const box = view.current!;
    Promise.all([import("@/lib/akademia/engine"), import("@/lib/akademia/fuel")])
      .then(([{ createEngine }, { addFuel }]) => {
        if (off) return;
        engine.current = createEngine(box, sim.current, {
          onPart: (p) => { if (p in FUEL_PARTS) setPart(p as Part); },
          onTick: () => {},
          extend: addFuel,
          frame: { x: 1.5, half: 4.5, yaw: 0.3, y: 0.95, halfH: 3.4 },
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
    Object.assign(sim.current, { play, part, show, fault, gas: gas / 100 });
    engine.current?.paint();
  }, [play, part, show, fault, gas, status]);

  const info = FUEL_PARTS[part];
  const now = FUEL_STATES[fuelState(gas, fault)];
  const bad = "bad" in now;

  return (
    <div className="bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-6">
        <Link href="/akademia" className="inline-flex items-center min-h-11 text-sm font-semibold text-green-700 hover:text-green-800">← {t.brand}</Link>
        <p className="text-sm text-gray-600 mb-2">{t.chap}</p>
        <div className="h-1.5 rounded bg-gray-200 max-w-md mb-4"><div className="h-1.5 w-4/10 rounded bg-green-500" /></div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">{t.title}</h1>
        <p className="text-gray-600 max-w-2xl leading-relaxed">{t.lead}</p>
      </div>

      <section ref={stage} className="bg-gray-900 text-white scroll-mt-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,1fr)_390px]">
          <div className="relative h-[min(48svh,440px)] min-h-80 lg:h-[min(74svh,640px)]">
            <div ref={view} className="absolute inset-0 cursor-grab active:cursor-grabbing [&>canvas]:block" />
            {status !== "ready" && <p className="absolute inset-0 grid place-items-center p-6 text-center text-gray-300">{status === "load" ? t.load : t.fail}</p>}
            <p className="absolute left-4 top-3 rounded-xl border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-300 pointer-events-none">{t.boost} <b className="text-white text-base">{boostBar(gas, fault)} bar</b></p>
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
              <span className="flex justify-between">{t.gas}<b className="text-white">{gas}%</b></span>
              <input type="range" min={0} max={100} value={gas} onChange={(e) => setGas(Number(e.target.value))} className="h-9 w-full accent-green-500" />
            </label>
            <div>
              <p className="text-sm text-gray-300 mb-1.5">{t.fault}</p>
              <div className="grid grid-cols-3 gap-2">
                {(["none", "filter", "hose"] as const).map((k) => (
                  <button key={k} onClick={() => setFault(k)} aria-pressed={fault === k} className={`min-h-12.5 px-1 rounded-xl border text-sm leading-tight font-bold ${fault === k ? (k === "none" ? "bg-white border-white text-gray-900" : "bg-red-600 border-red-400") : "border-gray-500"}`}>{t[k]}</button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {(["both", "fuel", "air"] as const).map((k) => (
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
          {(Object.keys(FUEL_PARTS) as Part[]).map((k) => (
            <button key={k} onClick={() => setPart(k)} aria-pressed={part === k} className={`min-h-11 px-3.5 rounded-xl border text-[15px] font-semibold ${part === k ? "bg-green-700 border-green-700 text-white" : "bg-white border-gray-300"}`}>{FUEL_PARTS[k][lang][0]}</button>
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
            {FUEL_CHECK.map((c) => (
              <li key={c.en[0]} className="max-w-xl text-gray-300 leading-relaxed"><strong className="block text-lg text-white">{c[lang][0]}</strong>{c[lang][1]}</li>
            ))}
          </ul>
        </div>
      </section>

      <Quiz questions={FUEL_QUIZ} label={t.show} onShow={(q) => { setPart(q.part as Part); setGas(q.gas); setFault(q.fault as Fault); setShow("both"); setPlay(!reduced()); stage.current?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }); }} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-4 grid gap-4">
        <section className="rounded-2xl bg-gray-900 text-white p-6 grid gap-4">
          <p className="text-gray-300">{t.next} <strong className="text-white">{t.nextN}</strong>. {t.soon}</p>
          <InterestButton place="karburanti" />
        </section>
        <Link href="/pjese-kembimi" className="grid place-items-center min-h-13 px-5 rounded-xl border border-gray-300 font-bold text-green-700 hover:bg-gray-50 text-center">{t.shop}</Link>
      </div>
    </div>
  );
}
