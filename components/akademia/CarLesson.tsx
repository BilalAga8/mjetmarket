"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ModelLangSwitch, { useModelLang } from "./ModelLang";
import { T } from "@/lib/akademia/motori";
import { CAR_CHECK, CAR_PARTS, CAR_QUIZ, T1 } from "@/lib/akademia/makina";
import Quiz from "./Quiz";

type Part = keyof typeof CAR_PARTS;
type Engine = { paint: () => void; dolly: (f: number) => void; dispose: () => void };

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function CarLesson() {
  const { lang } = useModelLang();
  const t = { ...T[lang], ...T1[lang] };
  const other = lang === "sq" ? "en" : "sq";

  const [play, setPlay] = useState(false);
  const [inside, setInside] = useState(false);
  const [part, setPart] = useState<Part>("engine");
  const [status, setStatus] = useState<"load" | "ready" | "fail">("load");

  const view = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const engine = useRef<Engine | null>(null);
  const sim = useRef({ play: false, inside: false, steer: 0, part: "engine" as string, dirty: true });

  useEffect(() => {
    let off = false;
    let timer = 0;
    const box = view.current!;
    import("@/lib/akademia/carEngine")
      .then(({ createCar }) => {
        if (off) return;
        engine.current = createCar(box, sim.current, { onPart: (p) => setPart(p as Part) });
        setStatus("ready");
        // Makina shfaqet e plotë, pastaj trupi bëhet i tejdukshëm.
        timer = window.setTimeout(() => setInside(true), reduced() ? 0 : 1600);
      })
      .catch((err) => {
        console.error(err);
        if (!off) setStatus("fail");
      });
    return () => {
      off = true;
      window.clearTimeout(timer);
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);

  useEffect(() => {
    Object.assign(sim.current, { play, inside, part });
    engine.current?.paint();
  }, [play, inside, part, status]);

  function pick(p: Part) {
    setPart(p);
    if (p !== "body" && p !== "tyres") setInside(true);
  }

  const info = CAR_PARTS[part];

  return (
    <div className="bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-6">
        <Link href="/akademia" className="inline-flex items-center min-h-11 text-sm font-semibold text-green-700 hover:text-green-800">← {t.brand}</Link>
        <p className="text-sm text-gray-600 mb-2">{t.chap}</p>
        <div className="h-1.5 rounded bg-gray-200 max-w-md mb-4"><div className="h-1.5 w-1/10 rounded bg-green-500" /></div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">{t.title}</h1>
        <p className="text-gray-600 max-w-2xl leading-relaxed">{t.lead}</p>
      </div>

      <section ref={stage} className="bg-gray-900 text-white scroll-mt-16">
        <div className="relative h-[min(50svh,460px)] min-h-80 lg:h-[min(66svh,620px)]">
          <div ref={view} className="absolute inset-0 cursor-grab active:cursor-grabbing [&>canvas]:block" />
          {status !== "ready" && <p className="absolute inset-0 grid place-items-center p-6 text-center text-gray-300">{status === "load" ? t.load : t.fail}</p>}
          <p className="absolute left-5 bottom-3 text-lg font-bold pointer-events-none">{info[lang][0]}</p>
          <div className="absolute right-4 top-3 grid gap-2">
            {([[0.8, "+", t.zin], [1.25, "−", t.zout]] as const).map(([f, sign, label]) => (
              <button key={sign} aria-label={label} onClick={() => engine.current?.dolly(f)} className="w-11 h-11 rounded-xl border border-gray-600 bg-gray-800 text-2xl leading-none">{sign}</button>
            ))}
          </div>
        </div>
        <div className="max-w-2xl mx-auto px-5 pt-1 pb-6 grid gap-3">
          <ModelLangSwitch />
          <div className="grid grid-cols-2 gap-2.5">
            <button onClick={() => setInside(!inside)} aria-pressed={inside} className="h-12.5 rounded-xl bg-green-500 text-green-950 font-bold">{inside ? t.shut : t.inside}</button>
            <button onClick={() => setPlay(!play)} className="h-12.5 rounded-xl border border-gray-500 font-bold">{play ? t.stop : t.play}</button>
          </div>
          <label className="grid text-sm text-gray-300">
            {t.steer}
            <input type="range" min={-100} max={100} defaultValue={0} onChange={(e) => { sim.current.steer = Number(e.target.value) / 100; }} className="h-9 w-full accent-green-500" />
          </label>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-2xl font-extrabold tracking-tight mb-3">{t.tap}</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {(Object.keys(CAR_PARTS) as Part[]).map((k) => (
            <button key={k} onClick={() => pick(k)} aria-pressed={part === k} className={`min-h-11 px-3.5 rounded-xl border text-[15px] font-semibold ${part === k ? "bg-green-700 border-green-700 text-white" : "bg-white border-gray-300"}`}>{CAR_PARTS[k][lang][0]}</button>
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
            {CAR_CHECK.map((c) => (
              <li key={c.en[0]} className="max-w-xl text-gray-300 leading-relaxed"><strong className="block text-lg text-white">{c[lang][0]}</strong>{c[lang][1]}</li>
            ))}
          </ul>
        </div>
      </section>

      <Quiz questions={CAR_QUIZ} label={lang === "sq" ? "Ma trego te makina" : "Show me on the car"} onShow={(q) => { pick(q.part as Part); stage.current?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }); }} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-4">
        <Link href="/akademia/motori" className="grid place-items-center min-h-13 px-5 rounded-xl bg-green-700 hover:bg-green-800 font-bold text-white text-center">{t.nextGo}</Link>
      </div>
    </div>
  );
}
