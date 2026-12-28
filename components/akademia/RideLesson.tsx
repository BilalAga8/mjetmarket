"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/lang";
import { T } from "@/lib/akademia/motori";
import { RIDE_CHECK, RIDE_PARTS, RIDE_QUIZ, RIDE_STATES, T8, WEAR, WET_STOP, ribLoad, rideState } from "@/lib/akademia/amortizatoret";
import InterestButton from "./InterestButton";
import Quiz from "./Quiz";

type Part = keyof typeof RIDE_PARTS;
type Engine = { paint: () => void; dolly: (f: number) => void; dispose: () => void };

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Pesë brezat e gomës parë nga poshtë: sa më e errët, aq më shumë peshë ose konsum. */
function Ribs({ load, gap, wet, wavy, dark }: { load: number[]; gap: number; wet?: boolean; wavy?: boolean; dark: string }) {
  const w = (120 - gap * 4) / 5;
  return (
    <svg viewBox="0 0 120 76" className="w-full rounded-lg" aria-hidden="true">
      <rect width="120" height="76" fill={wet ? "#38bdf8" : "#9ca3af"} />
      {load.map((v, i) => Array.from({ length: 5 }, (_, k) => (
        <g key={`${i}-${k}`}>
          <rect x={i * (w + gap)} y={k * 15.6} width={w} height={13.6} fill="#e5e7eb" />
          <rect x={i * (w + gap)} y={k * 15.6} width={w} height={13.6} fill={dark} opacity={wavy ? ((k + (i > 2 ? 1 : 0)) % 2 ? 0.9 : 0.1) : v} />
        </g>
      )))}
    </svg>
  );
}

export default function RideLesson() {
  const { lang } = useLanguage();
  const t = { ...T[lang], ...T8[lang] };
  const other = lang === "sq" ? "en" : "sq";

  const [shock, setShock] = useState<"good" | "worn">("good");
  const [bar, setBar] = useState(2.3);
  const [mm, setMm] = useState(8);
  const [wet, setWet] = useState(false);
  const [hits, setHits] = useState(0);
  const [live, setLive] = useState<{ swings: number; moving: boolean; trace: number[] }>({ swings: 0, moving: false, trace: [] });
  const [part, setPart] = useState<Part>("shock");
  const [status, setStatus] = useState<"load" | "ready" | "fail">("load");

  const view = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const engine = useRef<Engine | null>(null);
  const sim = useRef({ hits: 0, shock: "good" as string, bar: 2.3, mm: 8, wet: false, part: "shock" as string, dirty: true });

  useEffect(() => {
    let off = false;
    const box = view.current!;
    import("@/lib/akademia/suspension")
      .then(({ createSuspension }) => {
        if (off) return;
        engine.current = createSuspension(box, sim.current, {
          onPart: (p) => setPart(p as Part),
          onTick: setLive,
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
    Object.assign(sim.current, { part, shock, bar, mm, wet, hits });
    engine.current?.paint();
  }, [part, shock, bar, mm, wet, hits, status]);

  const stop = WET_STOP[String(mm)];
  const num = (v: number) => (lang === "sq" ? String(v).replace(".", ",") : String(v));
  const info = RIDE_PARTS[part];
  const now = RIDE_STATES[rideState({ shock, moving: live.moving, bar, mm, wet })];
  const bad = "bad" in now;

  return (
    <div className="bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-6">
        <Link href="/akademia" className="inline-flex items-center min-h-11 text-sm font-semibold text-green-700 hover:text-green-800">← {t.brand}</Link>
        <p className="text-sm text-gray-600 mb-2">{t.chap}</p>
        <div className="h-1.5 rounded bg-gray-200 max-w-md mb-4"><div className="h-1.5 w-8/10 rounded bg-green-500" /></div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">{t.title}</h1>
        <p className="text-gray-600 max-w-2xl leading-relaxed">{t.lead}</p>
      </div>

      <section ref={stage} className="bg-gray-900 text-white scroll-mt-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,1fr)_390px]">
          <div className="relative h-[min(48svh,440px)] min-h-80 lg:h-[min(74svh,640px)]">
            <div ref={view} className="absolute inset-0 cursor-grab active:cursor-grabbing [&>canvas]:block" />
            {status !== "ready" && <p className="absolute inset-0 grid place-items-center p-6 text-center text-gray-300">{status === "load" ? t.load : t.fail}</p>}
            <div className="absolute left-4 top-3 right-18 flex flex-wrap gap-1.5 sm:gap-2 pointer-events-none text-[13px] sm:text-sm text-gray-300">
              <p className="rounded-xl border border-gray-700 bg-gray-800 px-3 py-2">{t.swings} <b className="text-white">{live.swings}</b></p>
              <p className={`rounded-xl border px-3 py-2 ${bar <= 1.8 || bar >= 2.9 ? "bg-red-600 border-red-400 text-white" : "border-gray-700 bg-gray-800"}`}><b className="text-white">{num(bar)}</b> bar</p>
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
            <button onClick={() => setHits(hits + 1)} disabled={status !== "ready"} className="h-14 rounded-xl text-lg font-extrabold bg-green-500 text-green-950 disabled:opacity-60">{t.hit}</button>
            <div className="grid grid-cols-2 gap-2" role="group" aria-label={info[lang][0]}>
              {(["good", "worn"] as const).map((k) => (
                <button key={k} onClick={() => setShock(k)} aria-pressed={shock === k} className={`min-h-12 px-2 rounded-xl border text-[15px] leading-tight font-bold ${shock === k ? (k === "good" ? "bg-white border-white text-gray-900" : "bg-red-600 border-red-400") : "border-gray-500"}`}>{t[k]}</button>
              ))}
            </div>
            <div className="text-sm text-gray-300">
              <p className="mb-1">{t.trace}</p>
              <svg viewBox="0 0 160 40" preserveAspectRatio="none" className="h-14 w-full rounded-lg bg-gray-800" aria-hidden="true">
                <line x1="0" x2="160" y1="20" y2="20" stroke="#4b5563" vectorEffect="non-scaling-stroke" />
                {live.trace.length > 1 && <polyline points={live.trace.map((v, i) => `${(i / (live.trace.length - 1)) * 160},${20 - Math.max(-1, Math.min(1, v / 0.07)) * 18}`).join(" ")} fill="none" stroke={shock === "worn" ? "#f87171" : "#4ade80"} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />}
              </svg>
            </div>
            <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 items-center">
              <div className="text-xs text-gray-300"><Ribs load={ribLoad(bar)} gap={mm * 0.75} wet={wet} dark="#111827" /><p className="mt-1">{t.foot}</p></div>
              <label className="text-sm text-gray-300">{t.bar} <b className="text-white">{num(bar)} bar</b>
                <input type="range" min={1} max={3.5} step={0.1} value={bar} onChange={(e) => { setBar(Number(e.target.value)); setPart("tyre"); }} className="h-9 w-full accent-green-500" />
              </label>
            </div>
            <div className="grid grid-cols-3 gap-2" role="group" aria-label={t.depth}>
              {[8, 3, 1.6].map((v) => (
                <button key={v} onClick={() => { setMm(v); setPart("tyre"); }} aria-pressed={mm === v} className={`h-12 rounded-xl border font-bold ${mm === v ? "bg-white border-white text-gray-900" : "border-gray-500"}`}>{num(v)} mm</button>
              ))}
            </div>
            <button onClick={() => setWet(!wet)} aria-pressed={wet} className={`h-12 rounded-xl border font-bold ${wet ? "bg-blue-600 border-blue-400" : "border-gray-500"}`}>{wet ? t.wet : t.dry}</button>
            {wet && <p className="text-sm text-gray-300" aria-live="polite">{t.wetStop}: 80 km/h <b className="text-white">{stop[0]} m</b>, 120 km/h <b className="text-white">{stop[1]} m</b></p>}
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-2xl font-extrabold tracking-tight mb-3">{t.tap}</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {(Object.keys(RIDE_PARTS) as Part[]).map((k) => (
            <button key={k} onClick={() => setPart(k)} aria-pressed={part === k} className={`min-h-11 px-3.5 rounded-xl border text-[15px] font-semibold ${part === k ? "bg-green-700 border-green-700 text-white" : "bg-white border-gray-300"}`}>{RIDE_PARTS[k][lang][0]}</button>
          ))}
        </div>
        <div aria-live="polite" className="bg-green-50 rounded-2xl p-5 grid gap-2 content-start min-h-52 text-gray-700 leading-relaxed">
          <h3 className="text-xl font-bold text-gray-900">{info[lang][0]} <span className="font-normal text-gray-600">/ {info[other][0]}</span></h3>
          <p>{info[lang][1]}</p>
          <p><strong className="text-gray-900">{t.buy}</strong> {info[lang][2]}</p>
        </div>
        <p className="text-sm text-gray-600 mt-5">{t.note}</p>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-10">
        <h2 className="text-3xl font-extrabold tracking-tight mb-1 text-balance">{t.readT}</h2>
        <p className="text-gray-600 mb-5">{t.readN}</p>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-7">
          {WEAR.map((w) => (
            <li key={w.en[0]} className="text-[15px] leading-relaxed text-gray-700"><Ribs load={w.ribs} gap={4} wavy={w.wavy} dark="#111827" /><strong className="block mt-2 text-lg leading-snug text-gray-900">{w[lang][0]}</strong>{w[lang][1]}</li>
          ))}
        </ul>
      </section>

      <section className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <h2 className="text-3xl font-extrabold tracking-tight mb-5 text-balance">{t.checkT}</h2>
          <ul className="grid md:grid-cols-2 gap-x-10 gap-y-5">
            {RIDE_CHECK.map((c) => (
              <li key={c.en[0]} className="max-w-xl text-gray-300 leading-relaxed"><strong className="block text-lg text-white">{c[lang][0]}</strong>{c[lang][1]}</li>
            ))}
          </ul>
        </div>
      </section>

      <Quiz questions={RIDE_QUIZ} label={t.show} onShow={(q) => { setPart(q.part as Part); setShock(q.shock as "good" | "worn"); setBar(q.bar); setMm(q.mm); setWet(q.wet); if (q.hit) setHits(hits + 1); stage.current?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }); }} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-4 grid gap-4">
        <section className="rounded-2xl bg-gray-900 text-white p-6 grid gap-4">
          <p className="text-gray-300">{t.next} <strong className="text-white">{t.nextN}</strong>. {t.soon}</p>
          <InterestButton place="amortizatoret" />
        </section>
        <Link href="/pjese-kembimi" className="grid place-items-center min-h-13 px-5 rounded-xl border border-gray-300 font-bold text-green-700 hover:bg-gray-50 text-center">{t.shop}</Link>
      </div>
    </div>
  );
}
