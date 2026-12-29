"use client";

import { useState } from "react";
import { useModelLang } from "./ModelLang";
import { T } from "@/lib/akademia/motori";

type Text = (string | string[])[];
type Question = { ok: number; part: string; sq: Text; en: Text };

export default function Quiz<Q extends Question>({ questions, label, onShow }: { questions: Q[]; label: string; onShow: (q: Q) => void }) {
  const { lang } = useModelLang();
  const t = T[lang];
  const [n, setN] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const box = "max-w-2xl mx-auto px-4 sm:px-6 py-10 grid gap-3";
  const main = "min-h-12.5 px-5 rounded-xl bg-green-700 hover:bg-green-800 text-white font-bold";

  if (n >= questions.length) {
    const score = picks.filter((p, i) => p === questions[i].ok).length;
    return (
      <section className={box} aria-live="polite">
        <h2 className="text-3xl font-extrabold tracking-tight">{t.score} {score} {t.of} {questions.length}</h2>
        <p className="text-gray-700">{score === 5 ? t.r5 : score >= 3 ? t.r3 : t.r0}</p>
        <div><button className={main} onClick={() => { setN(0); setPicks([]); }}>{t.again}</button></div>
      </section>
    );
  }

  const q = questions[n];
  const [text, options, why] = q[lang] as [string, string[], string];
  const pick = picks[n];
  const done = pick !== undefined;

  return (
    <section className={box}>
      <p className="text-gray-600 text-[15px]">{t.q} {n + 1} {t.of} {questions.length}</p>
      <h2 className="text-2xl font-extrabold tracking-tight leading-tight text-balance">{text}</h2>
      {options.map((o, i) => (
        <button key={o} disabled={done} onClick={() => setPicks([...picks.slice(0, n), i])} className={`min-h-13.5 px-4 py-2.5 rounded-xl border-2 text-left font-medium ${done && i === q.ok ? "border-green-700 bg-green-50" : done && i === pick ? "border-red-700 bg-red-50" : "border-gray-300 bg-white"}`}>{o}</button>
      ))}
      <p aria-live="polite" className="min-h-18 leading-relaxed">{done && <><strong>{pick === q.ok ? t.yes : t.no}</strong> {why}</>}</p>
      <div className="flex flex-wrap gap-2.5 min-h-12.5">
        {done && (
          <>
            <button className={main} onClick={() => setN(n + 1)}>{n === questions.length - 1 ? t.res : t.fwd}</button>
            <button className="min-h-12.5 px-5 rounded-xl border border-gray-300 font-bold" onClick={() => onShow(q)}>{label}</button>
          </>
        )}
      </div>
    </section>
  );
}
