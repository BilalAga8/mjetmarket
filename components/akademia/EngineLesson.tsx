"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/lang";
import { CHECK, OFF, PARTS, QUIZ, STROKES, T, phase } from "@/lib/akademia/motori";
import InterestButton from "./InterestButton";

type Part = keyof typeof PARTS;
type Engine = { paint: () => void; dolly: (f: number) => void; dispose: () => void };

const START = 30;
const strokesAt = (angle: number) => OFF.map((_, i) => Math.floor(phase(angle, i) / 180));
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function EngineLesson() {
  const { lang } = useLanguage();
  const t = T[lang];
  const other = lang === "sq" ? "en" : "sq";

  const [play, setPlay] = useState(false);
  const [open, setOpen] = useState(false);
  const [cyl, setCyl] = useState(0);
  const [part, setPart] = useState<Part>("piston");
  const [strokes, setStrokes] = useState(() => strokesAt(START));
  const [status, setStatus] = useState<"load" | "ready" | "fail">("load");

  const view = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const turn = useRef<HTMLInputElement>(null);
  const engine = useRef<Engine | null>(null);
  const sim = useRef({ angle: START, play: false, open: false, cyl: 0, part: "piston" as string, speed: 90, dirty: true });

  function sync() {
    if (turn.current) turn.current.value = String(sim.current.angle);
    const next = strokesAt(sim.current.angle);
    setStrokes((old) => (old.join() === next.join() ? old : next));
  }

  // Three.js shkarkohet vetëm në këtë faqe, pasi teksti është shfaqur.
  useEffect(() => {
    let off = false;
    const box = view.current!;
    import("@/lib/akademia/engine")
      .then(({ createEngine }) => {
        if (off) return;
        engine.current = createEngine(box, sim.current, { onPart: (p) => setPart(p as Part), onTick: sync });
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
    Object.assign(sim.current, { play, open, cyl, part });
    engine.current?.paint();
  }, [play, open, cyl, part, status]);

  function setAngle(angle: number) {
    sim.current.angle = angle;
    sim.current.dirty = true;
    sync();
  }

  function showOnEngine(p: Part, angle: number) {
    setPlay(false);
    sim.current.play = false;
    setPart(p);
    setCyl(0);
    setAngle(angle);
    stage.current?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
  }

  const stroke = STROKES[strokes[cyl]][lang];
  const info = PARTS[part];

  return (
    <div className="bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-6">
        <Link href="/akademia" className="inline-flex items-center min-h-11 text-sm font-semibold text-green-700 hover:text-green-800">← {t.brand}</Link>
        <p className="text-sm text-gray-600 mb-2">{t.chap}</p>
        <div className="h-1.5 rounded bg-gray-200 max-w-md mb-4"><div className="h-1.5 w-1/5 rounded bg-green-500" /></div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">{t.title}</h1>
        <p className="text-gray-600 max-w-2xl leading-relaxed">{t.lead}</p>
      </div>

      <section ref={stage} className="bg-gray-900 text-white scroll-mt-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,1fr)_390px]">
          <div className="relative h-[min(56svh,520px)] min-h-85 lg:h-[min(74svh,640px)]">
            <div ref={view} className="absolute inset-0 cursor-grab active:cursor-grabbing [&>canvas]:block" />
            {status !== "ready" && <p className="absolute inset-0 grid place-items-center p-6 text-center text-gray-300">{status === "load" ? t.load : t.fail}</p>}
            <p className="absolute left-5 bottom-3 text-lg font-bold pointer-events-none">{info[lang][0]}</p>
            <div className="absolute right-4 top-3 grid gap-2">
              {([[0.8, "+", t.zin], [1.25, "−", t.zout]] as const).map(([f, sign, label]) => (
                <button key={sign} aria-label={label} onClick={() => engine.current?.dolly(f)} className="w-11 h-11 rounded-xl border border-gray-600 bg-gray-800 text-2xl leading-none">{sign}</button>
              ))}
            </div>
          </div>

          <div className="px-5 pt-1 pb-6 grid gap-3 content-center">
            <div className="grid grid-cols-4 gap-2">
              {strokes.map((k, i) => (
                <button key={i} onClick={() => setCyl(i)} aria-pressed={cyl === i} aria-label={`${t.cyl} ${i + 1}: ${STROKES[k][lang][0]}`} style={{ background: STROKES[k].c }} className={`min-h-14 rounded-xl border-2 leading-tight ${cyl === i ? "border-white" : "border-transparent"}`}>
                  <span className="block text-lg font-bold">{i + 1}</span>
                  <span className="block text-[12.5px] tracking-tight">{STROKES[k][lang][0]}</span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button onClick={() => setPlay(!play)} className="h-12.5 rounded-xl bg-green-500 text-green-950 font-bold">{play ? t.stop : t.play}</button>
              <button onClick={() => setOpen(!open)} aria-pressed={open} className="h-12.5 rounded-xl border border-gray-500 font-bold">{open ? t.close : t.open}</button>
            </div>
            <label className="grid text-sm text-gray-300">
              {t.hand}
              <input ref={turn} type="range" min={0} max={719} defaultValue={START} onChange={(e) => { const a = Number(e.target.value); sim.current.play = false; setPlay(false); setAngle(a); }} className="h-9 w-full accent-green-500" />
            </label>
            <label className="grid text-sm text-gray-300">
              {t.speed}
              <input type="range" min={15} max={600} defaultValue={90} onChange={(e) => { sim.current.speed = Number(e.target.value); }} className="h-9 w-full accent-green-500" />
            </label>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-12">
        <section className="min-h-28">
          <h2 className="text-2xl font-extrabold tracking-tight mb-2">{t.cyl} {cyl + 1}: {stroke[0]}</h2>
          <p className="text-gray-700 leading-relaxed">{stroke[1]}</p>
        </section>
        <section>
          <h2 className="text-2xl font-extrabold tracking-tight mb-3">{t.tap}</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {(Object.keys(PARTS) as Part[]).map((k) => (
              <button key={k} onClick={() => setPart(k)} aria-pressed={part === k} className={`min-h-11 px-3.5 rounded-xl border text-[15px] font-semibold ${part === k ? "bg-green-700 border-green-700 text-white" : "bg-white border-gray-300"}`}>{PARTS[k][lang][0]}</button>
            ))}
          </div>
          <div aria-live="polite" className="bg-green-50 rounded-2xl p-5 grid gap-2 content-start min-h-48 text-gray-700 leading-relaxed">
            <h3 className="text-xl font-bold text-gray-900">{info[lang][0]} <span className="font-normal text-gray-600">/ {info[other][0]}</span></h3>
            <p>{info[lang][1]}</p>
            <p><strong className="text-gray-900">{t.buy}</strong> {info[lang][2]}</p>
          </div>
        </section>
        <p className="text-sm text-gray-600 lg:col-span-2">{t.note}</p>
      </div>

      <section className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <h2 className="text-3xl font-extrabold tracking-tight mb-5 text-balance">{t.checkT}</h2>
          <ul className="grid md:grid-cols-2 gap-x-10 gap-y-5">
            {CHECK.map((c) => (
              <li key={c.en[0]} className="max-w-xl text-gray-300 leading-relaxed"><strong className="block text-lg text-white">{c[lang][0]}</strong>{c[lang][1]}</li>
            ))}
          </ul>
        </div>
      </section>

      <Quiz onShow={showOnEngine} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-4 grid gap-4">
        <section className="rounded-2xl bg-gray-900 text-white p-6 grid gap-4">
          <p className="text-gray-300">{t.next} <strong className="text-white">{t.nextN}</strong>. {t.soon}</p>
          <InterestButton place="motori" />
        </section>
        <Link href="/pjese-kembimi" className="grid place-items-center min-h-13 px-5 rounded-xl border border-gray-300 font-bold text-green-700 hover:bg-gray-50 text-center">{t.shop}</Link>
      </div>
    </div>
  );
}

function Quiz({ onShow }: { onShow: (part: Part, angle: number) => void }) {
  const { lang } = useLanguage();
  const t = T[lang];
  const [n, setN] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const box = "max-w-2xl mx-auto px-4 sm:px-6 py-10 grid gap-3";
  const main = "min-h-12.5 px-5 rounded-xl bg-green-700 hover:bg-green-800 text-white font-bold";

  if (n >= QUIZ.length) {
    const score = picks.filter((p, i) => p === QUIZ[i].ok).length;
    return (
      <section className={box} aria-live="polite">
        <h2 className="text-3xl font-extrabold tracking-tight">{t.score} {score} {t.of} {QUIZ.length}</h2>
        <p className="text-gray-700">{score === 5 ? t.r5 : score >= 3 ? t.r3 : t.r0}</p>
        <div><button className={main} onClick={() => { setN(0); setPicks([]); }}>{t.again}</button></div>
      </section>
    );
  }

  const q = QUIZ[n];
  const [text, options, why] = q[lang] as [string, string[], string];
  const pick = picks[n];
  const done = pick !== undefined;

  return (
    <section className={box}>
      <p className="text-gray-600 text-[15px]">{t.q} {n + 1} {t.of} {QUIZ.length}</p>
      <h2 className="text-2xl font-extrabold tracking-tight leading-tight text-balance">{text}</h2>
      {options.map((o, i) => (
        <button key={o} disabled={done} onClick={() => setPicks([...picks.slice(0, n), i])} className={`min-h-13.5 px-4 py-2.5 rounded-xl border-2 text-left font-medium ${done && i === q.ok ? "border-green-700 bg-green-50" : done && i === pick ? "border-red-700 bg-red-50" : "border-gray-300 bg-white"}`}>{o}</button>
      ))}
      <p aria-live="polite" className="min-h-18 leading-relaxed">{done && <><strong>{pick === q.ok ? t.yes : t.no}</strong> {why}</>}</p>
      <div className="flex flex-wrap gap-2.5 min-h-12.5">
        {done && (
          <>
            <button className={main} onClick={() => setN(n + 1)}>{n === QUIZ.length - 1 ? t.res : t.fwd}</button>
            <button className="min-h-12.5 px-5 rounded-xl border border-gray-300 font-bold" onClick={() => onShow(q.part as Part, q.at)}>{t.show}</button>
          </>
        )}
      </div>
    </section>
  );
}
