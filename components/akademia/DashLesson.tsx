"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ModelLangSwitch, { useModelLang } from "./ModelLang";
import { T } from "@/lib/akademia/motori";
import { DASH_CHECK, DASH_QUIZ, LIGHTS, T9, dashState, isLit, screenText } from "@/lib/akademia/kroskoti";
import Quiz from "./Quiz";

type Light = keyof typeof LIGHTS;
type Key = "off" | "on" | "run";
type Trick = "honest" | "cleared" | "hidden";
type Engine = { paint: () => void; dolly: (f: number) => void; dispose: () => void };

const KEYS = Object.keys(LIGHTS) as Light[];
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Icon({ k, className }: { k: Light; className: string }) {
  const l = LIGHTS[k];
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={l.d} />
      {"text" in l && <text x="12" y="13.9" textAnchor="middle" fontSize="5" fontWeight="800" fill="currentColor" stroke="none">{l.text}</text>}
    </svg>
  );
}

export default function DashLesson() {
  const { lang } = useModelLang();
  const t = { ...T[lang], ...T9[lang] };

  const [key, setKey] = useState<Key>("off");
  const [fault, setFault] = useState<Light | null>(null);
  const [trick, setTrick] = useState<Trick>("honest");
  const [obd, setObd] = useState(false);
  const [status, setStatus] = useState<"load" | "ready" | "fail">("load");

  const view = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const engine = useRef<Engine | null>(null);
  const sim = useRef({ key: "off" as string, fault: null as string | null, trick: "honest" as string, obd: false, screen: ["", "", ""], part: "", dirty: true });

  function light(k: Light) {
    setFault(k);
    setTrick("honest");
    setKey("run");
  }
  function seller(k: Trick) {
    setTrick(k);
    if (k === "honest") return setFault(null);
    setFault(k === "cleared" ? "engine" : "airbag");
    setKey(k === "cleared" ? "run" : "on");
  }

  useEffect(() => {
    let off = false;
    const box = view.current!;
    import("@/lib/akademia/dash")
      .then(({ createDash }) => {
        if (off) return;
        engine.current = createDash(box, sim.current, {
          onPart: (p) => {
            if (p === "reader") setObd((o) => !o);
            else if (p === "key") setKey((o) => (o === "off" ? "on" : o === "on" ? "run" : "off"));
            else light(p as Light);
          },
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

  const dash = { key, fault, trick, obd };
  const screen = screenText(dash, lang);
  const line = screen.join("|");

  useEffect(() => {
    Object.assign(sim.current, { key, fault, trick, obd, screen: line.split("|") });
    engine.current?.paint();
  }, [key, fault, trick, obd, line, status]);

  const now = dashState(dash);
  const seg = (on: boolean, bad = false) => `min-h-12 px-1 rounded-xl border text-sm leading-tight font-bold ${on ? (bad ? "bg-red-600 border-red-400" : "bg-white border-white text-gray-900") : "border-gray-500"}`;

  return (
    <div className="bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-6">
        <Link href="/akademia" className="inline-flex items-center min-h-11 text-sm font-semibold text-green-700 hover:text-green-800">← {t.brand}</Link>
        <p className="text-sm text-gray-600 mb-2">{t.chap}</p>
        <div className="h-1.5 rounded bg-gray-200 max-w-md mb-4"><div className="h-1.5 w-9/10 rounded bg-green-500" /></div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">{t.title}</h1>
        <p className="text-gray-600 max-w-2xl leading-relaxed">{t.lead}</p>
      </div>

      <section ref={stage} className="bg-gray-900 text-white scroll-mt-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,1fr)_390px]">
          <div className="relative h-[min(42svh,400px)] min-h-76 lg:h-[min(74svh,640px)]">
            <div ref={view} className="absolute inset-0 cursor-grab active:cursor-grabbing [&>canvas]:block" />
            {status !== "ready" && <p className="absolute inset-0 grid place-items-center p-6 text-center text-gray-300">{status === "load" ? t.load : t.fail}</p>}
            <div className="absolute right-4 bottom-3 flex gap-2">
              {([[0.8, "+", t.zin], [1.25, "−", t.zout]] as const).map(([f, sign, label]) => (
                <button key={sign} aria-label={label} onClick={() => engine.current?.dolly(f)} className="w-11 h-11 rounded-xl border border-gray-600 bg-gray-800 text-2xl leading-none">{sign}</button>
              ))}
            </div>
          </div>

          <div className="px-5 pt-1 pb-6 grid gap-3 content-center">
            <ModelLangSwitch />
            <div aria-live="polite" className={`rounded-xl p-4 min-h-37 ${now.bad ? "bg-red-900" : now.warn ? "bg-amber-900" : "bg-gray-800"}`}>
              <h2 className="text-lg font-extrabold mb-1">{now[lang][0]}</h2>
              <p className="text-[15px] leading-relaxed text-gray-200">{now[lang][1]}</p>
            </div>
            <div className="grid grid-cols-3 gap-2" role="group" aria-label={t.keyL}>
              {(["off", "on", "run"] as const).map((k) => <button key={k} onClick={() => setKey(k)} aria-pressed={key === k} className={seg(key === k)}>{t[k]}</button>)}
            </div>
            <button onClick={() => setObd(!obd)} aria-pressed={obd} className={`h-12 rounded-xl font-bold ${obd ? "border border-gray-500" : "bg-green-500 text-green-950"}`}>{obd ? t.unplug : t.plug}</button>
            {obd && <p aria-live="polite" className="rounded-xl bg-green-950 px-4 py-3 text-[15px] leading-snug text-green-100">{screen[0] && <b className="text-lg text-white mr-2">{screen[0]}</b>}{screen[1]}{screen[2] && <span className="block text-amber-200">{screen[2]}</span>}</p>}
            <p className="text-sm text-gray-300 -mb-1">{t.pick}</p>
            <div className="grid grid-cols-6 gap-1.5" role="group" aria-label={t.pick}>
              {KEYS.map((k) => (
                <button key={k} onClick={() => light(k)} aria-label={LIGHTS[k][lang][0]} aria-pressed={fault === k} className={`h-12 grid place-items-center rounded-xl border ${fault === k ? "border-green-400" : "border-gray-700"} ${isLit(k, dash) ? (LIGHTS[k].red ? "text-red-500" : "text-amber-400") : "text-gray-400"} bg-gray-950`}><Icon k={k} className="w-8 h-8" /></button>
              ))}
            </div>
            <p className="text-sm text-gray-300 -mb-1">{t.trickL}</p>
            <div className="grid grid-cols-3 gap-2" role="group" aria-label={t.trickL}>
              {(["honest", "cleared", "hidden"] as const).map((k) => <button key={k} onClick={() => seller(k)} aria-pressed={trick === k} className={seg(trick === k, k !== "honest")}>{t[k]}</button>)}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <h2 className="text-3xl font-extrabold tracking-tight mb-2 text-balance">{t.allT}</h2>
        <p className="text-gray-600 max-w-2xl leading-relaxed mb-7">{t.allN}</p>
        <ul className="grid md:grid-cols-2 gap-x-12 gap-y-6">
          {KEYS.map((k) => (
            <li key={k} className="flex gap-4 leading-relaxed text-gray-700">
              <span className={`grid place-items-center shrink-0 w-14 h-14 rounded-xl bg-gray-900 ${LIGHTS[k].red ? "text-red-500" : "text-amber-400"}`}><Icon k={k} className="w-10 h-10" /></span>
              <span><strong className="block text-lg leading-snug text-gray-900">{LIGHTS[k][lang][0]}</strong>{LIGHTS[k][lang][1]}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-gray-600 mt-8 max-w-3xl">{t.note}</p>
      </section>

      <section className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <h2 className="text-3xl font-extrabold tracking-tight mb-5 text-balance">{t.checkT}</h2>
          <ul className="grid md:grid-cols-2 gap-x-10 gap-y-5">
            {DASH_CHECK.map((c) => (
              <li key={c.en[0]} className="max-w-xl text-gray-300 leading-relaxed"><strong className="block text-lg text-white">{c[lang][0]}</strong>{c[lang][1]}</li>
            ))}
          </ul>
        </div>
      </section>

      <Quiz questions={DASH_QUIZ} label={t.show} onShow={(q) => { setFault(q.part as Light); setKey(q.key as Key); setTrick(q.trick as Trick); setObd(q.obd); stage.current?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }); }} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-4 grid gap-4">
        <Link href="/akademia/kontrolli" className="grid place-items-center min-h-13 px-5 rounded-xl bg-green-700 hover:bg-green-800 font-bold text-white text-center">{t.next} {t.nextN}</Link>
        <Link href="/pjese-kembimi" className="grid place-items-center min-h-13 px-5 rounded-xl border border-gray-300 font-bold text-green-700 hover:bg-gray-50 text-center">{t.shop}</Link>
      </div>
    </div>
  );
}
