"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/lang";
import { T } from "@/lib/akademia/motori";
import { brakeDist, decel, reactDist } from "@/lib/akademia/brakesim";
import { BRAKE_CHECK, BRAKE_FAIL, BRAKE_PARTS, BRAKE_QUIZ, BRAKE_STATES, T7, brakeState } from "@/lib/akademia/frenat";
import InterestButton from "./InterestButton";
import Quiz from "./Quiz";

type Part = keyof typeof BRAKE_PARTS;
type Phase = "drive" | "brake" | "stop";
type Fault = "none" | "worn" | "fluid";
type Engine = { paint: () => void; dolly: (f: number) => void; dispose: () => void };

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function BrakeLesson() {
  const { lang } = useLanguage();
  const t = { ...T[lang], ...T7[lang] };
  const other = lang === "sq" ? "en" : "sq";

  const [phase, setPhase] = useState<Phase>("drive");
  const [kmh, setKmh] = useState(90);
  const [fault, setFault] = useState<Fault>("none");
  const [wet, setWet] = useState(false);
  const [live, setLive] = useState({ kmh: 90, temp: 60, dist: 0 });
  const [result, setResult] = useState<{ kmh: number; dist: number } | null>(null);
  const [part, setPart] = useState<Part>("pads");
  const [status, setStatus] = useState<"load" | "ready" | "fail">("load");

  const view = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const engine = useRef<Engine | null>(null);
  const sim = useRef({ phase: "drive" as string, kmh: 90, fault: "none" as string, wet: false, cool: false, part: "pads" as string, dirty: true });

  useEffect(() => {
    let off = false;
    const box = view.current!;
    import("@/lib/akademia/brakes")
      .then(({ createBrakes }) => {
        if (off) return;
        engine.current = createBrakes(box, sim.current, {
          onPart: (p) => setPart(p as Part),
          onTick: (n) => setLive((o) => (o.kmh === n.kmh && o.temp === n.temp && o.dist === n.dist ? o : n)),
          onStop: (dist) => { setPhase("stop"); setResult({ kmh: sim.current.kmh, dist }); },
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
    Object.assign(sim.current, { part, phase, kmh, fault, wet });
    engine.current?.paint();
  }, [part, phase, kmh, fault, wet, status]);

  // Çdo ndryshim i kushteve e nis provën nga e para.
  function change(run: () => void) {
    run();
    sim.current.cool = true;
    setPhase("drive");
    setResult(null);
  }

  const best = { react: reactDist(kmh), stop: brakeDist(kmh, decel({ wet: false, fault: "none", temp: 60 })) };
  const mine = result && result.kmh === kmh ? { react: reactDist(kmh), stop: result.dist } : phase === "brake" ? { react: reactDist(kmh), stop: live.dist } : null;
  const scale = Math.max(best.react + best.stop, mine ? mine.react + mine.stop : 0) * 1.05;

  const info = BRAKE_PARTS[part];
  const now = BRAKE_STATES[brakeState({ phase, fault, wet, temp: live.temp })];
  const bad = "bad" in now;

  return (
    <div className="bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-6">
        <Link href="/akademia" className="inline-flex items-center min-h-11 text-sm font-semibold text-green-700 hover:text-green-800">← {t.brand}</Link>
        <p className="text-sm text-gray-600 mb-2">{t.chap}</p>
        <div className="h-1.5 rounded bg-gray-200 max-w-md mb-4"><div className="h-1.5 w-7/10 rounded bg-green-500" /></div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">{t.title}</h1>
        <p className="text-gray-600 max-w-2xl leading-relaxed">{t.lead}</p>
      </div>

      <section ref={stage} className="bg-gray-900 text-white scroll-mt-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,1fr)_390px]">
          <div className="relative h-[min(48svh,440px)] min-h-80 lg:h-[min(74svh,640px)]">
            <div ref={view} className="absolute inset-0 cursor-grab active:cursor-grabbing [&>canvas]:block" />
            {status !== "ready" && <p className="absolute inset-0 grid place-items-center p-6 text-center text-gray-300">{status === "load" ? t.load : t.fail}</p>}
            <div className="absolute left-4 top-3 right-18 flex flex-wrap gap-1.5 sm:gap-2 pointer-events-none text-[13px] sm:text-sm text-gray-300">
              <p className="rounded-xl border border-gray-700 bg-gray-800 px-3 py-2"><b className="text-white">{live.kmh}</b> km/h</p>
              <p className={`rounded-xl border px-3 py-2 ${live.temp >= (fault === "fluid" ? 260 : 430) ? "bg-red-600 border-red-400 text-white" : "border-gray-700 bg-gray-800"}`}>{t.disc} <b className="text-white">{live.temp} °C</b></p>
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
            <button onClick={() => { if (phase === "drive") setPhase("brake"); else setPhase("drive"); }} disabled={phase === "brake" || status !== "ready"} className={`h-14 rounded-xl text-lg font-extrabold disabled:opacity-60 ${phase === "stop" ? "bg-green-500 text-green-950" : "bg-red-600"}`}>{phase === "stop" ? t.again : t.brake}</button>
            <div className="grid gap-2 text-sm" aria-live="polite">
              <p className="text-gray-300">{t.total}</p>
              {([[t.best, best, "bg-green-500"], [t.mine, mine, "bg-red-500"]] as const).map(([label, d, color]) => (
                <div key={label}>
                  <p className="flex justify-between"><span className="text-gray-300">{label}</span><b className="text-base">{d ? `${Math.round(d.react + d.stop)} m` : "–"}</b></p>
                  <div className="flex h-3.5 rounded bg-gray-800 overflow-hidden">
                    {d && <><span className="bg-gray-400" style={{ width: `${(d.react / scale) * 100}%` }} /><span className={color} style={{ width: `${(d.stop / scale) * 100}%` }} /></>}
                  </div>
                </div>
              ))}
              <p className="text-gray-300">{Math.round(best.react)} m {t.react} + {Math.round(mine ? mine.stop : best.stop)} m {t.stop}</p>
            </div>
            <div className="grid grid-cols-3 gap-2" role="group" aria-label={t.speed}>
              {[50, 90, 130].map((v) => (
                <button key={v} onClick={() => change(() => setKmh(v))} aria-pressed={kmh === v} className={`h-12 rounded-xl border font-bold ${kmh === v ? "bg-white border-white text-gray-900" : "border-gray-500"}`}>{v} km/h</button>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2" role="group" aria-label={t.cond}>
              {(["none", "worn", "fluid"] as const).map((k) => (
                <button key={k} onClick={() => change(() => setFault(k))} aria-pressed={fault === k} className={`min-h-12 px-1 rounded-xl border text-sm leading-tight font-bold ${fault === k ? (k === "none" ? "bg-white border-white text-gray-900" : "bg-red-600 border-red-400") : "border-gray-500"}`}>{t[k]}</button>
              ))}
            </div>
            <button onClick={() => change(() => setWet(!wet))} aria-pressed={wet} className={`h-12 rounded-xl border font-bold ${wet ? "bg-blue-600 border-blue-400" : "border-gray-500"}`}>{wet ? t.wet : t.dry}</button>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-2xl font-extrabold tracking-tight mb-3">{t.tap}</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {(Object.keys(BRAKE_PARTS) as Part[]).map((k) => (
            <button key={k} onClick={() => setPart(k)} aria-pressed={part === k} className={`min-h-11 px-3.5 rounded-xl border text-[15px] font-semibold ${part === k ? "bg-green-700 border-green-700 text-white" : "bg-white border-gray-300"}`}>{BRAKE_PARTS[k][lang][0]}</button>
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
            {BRAKE_CHECK.map((c) => (
              <li key={c.en[0]} className="max-w-xl text-gray-300 leading-relaxed"><strong className="block text-lg text-white">{c[lang][0]}</strong>{c[lang][1]}</li>
            ))}
          </ul>
          <h2 className="text-3xl font-extrabold tracking-tight mt-12 mb-5 text-balance">{t.failT}</h2>
          <ol className="grid gap-3 max-w-3xl text-gray-200 leading-relaxed">
            {BRAKE_FAIL[lang].map((step, i) => (
              <li key={step} className="flex gap-4"><b className="w-6 shrink-0 text-xl leading-7 text-green-400">{i + 1}</b><span>{step}</span></li>
            ))}
          </ol>
          <p className="mt-5 max-w-3xl rounded-xl bg-red-900 p-4 leading-relaxed">{t.failN}</p>
        </div>
      </section>

      <Quiz questions={BRAKE_QUIZ} label={t.show} onShow={(q) => { setPart(q.part as Part); change(() => { setKmh(q.kmh); setFault(q.fault as Fault); setWet(q.wet); }); stage.current?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }); }} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-4 grid gap-4">
        <section className="rounded-2xl bg-gray-900 text-white p-6 grid gap-4">
          <p className="text-gray-300">{t.next} <strong className="text-white">{t.nextN}</strong>. {t.soon}</p>
          <InterestButton place="frenat" />
        </section>
        <Link href="/pjese-kembimi" className="grid place-items-center min-h-13 px-5 rounded-xl border border-gray-300 font-bold text-green-700 hover:bg-gray-50 text-center">{t.shop}</Link>
      </div>
    </div>
  );
}
