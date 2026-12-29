"use client";

import { useLanguage } from "@/lib/lang";
import { useState } from "react";
import Link from "next/link";
import { PASS, useProgress } from "@/lib/akademia/progress";
import type { Both, Q } from "@/lib/akademia/kursi/types";
import { K, MAIN, SIDE } from "./kursi";

const COUNT = 10;
function shuffle<X>(list: X[]): X[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// Ruhet radha, jo teksti, që provimi të vazhdojë edhe kur ndërrohet gjuha
type Card = { q: Both<Q>; order: number[] };
const deal = (pool: Both<Q>[]): Card[] => shuffle(pool).slice(0, COUNT).map((q) => ({ q, order: shuffle(q.sq[1].map((_, i) => i)) }));

export default function ExamView({ id, title, pool, next, all }: { id: string; title: Both<string>; pool: Both<Q>[]; next: { id: string; t: Both<string> } | null; all: string[] }) {
  const { lang } = useLanguage();
  const t = K[lang];
  const { save, progress } = useProgress();
  const [cards, setCards] = useState<Card[]>([]);
  const qs = cards.map(({ q, order }): Q => [q[lang][0], order.map((i) => q[lang][1][i]), order.indexOf(q[lang][2]), q[lang][3]]);
  const [picks, setPicks] = useState<number[]>([]);
  const [pick, setPick] = useState<number | null>(null);
  const [state, setState] = useState<"" | "saving" | "err">("");
  const box = "max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid gap-4 text-gray-900";
  const back = <Link href={`/akademia/kursi/${id}`} className="inline-flex items-center min-h-11 font-semibold text-green-700">← {title[lang]}</Link>;
  const score = qs.length ? Math.round((picks.filter((p, i) => p === qs[i][2]).length / qs.length) * 100) : 0;

  function begin() { setCards(deal(pool)); setPicks([]); setPick(null); setState(""); }

  async function store(value: number) {
    setState("saving");
    const ok = await save((p) => {
      const exams = { ...p.p, [id]: Math.max(value, p.p[id] ?? 0) };
      const finished = all.every((m) => (exams[m] ?? 0) >= PASS);
      return { ...p, p: exams, c: p.c ?? (finished ? new Date().toISOString().slice(0, 10) : undefined) };
    }).catch(() => false);
    setState(ok ? "" : "err");
  }

  function forward() {
    if (pick === null) return;
    const list = [...picks, pick];
    setPicks(list); setPick(null);
    if (list.length === qs.length) store(Math.round((list.filter((p, i) => p === qs[i][2]).length / qs.length) * 100));
  }

  if (!qs.length) return (
    <section className={box}>
      {back}
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{t.exam}</h1>
      <p className="text-lg text-gray-700 leading-relaxed">{t.examP}</p>
      <div><button className={MAIN} onClick={begin}>{t.start}</button></div>
    </section>
  );

  if (picks.length === qs.length) {
    const wrong = qs.filter((q, i) => picks[i] !== q[2]);
    const ok = score >= PASS;
    return (
      <section className={box} aria-live="polite">
        {back}
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{ok ? t.pass : t.fail}: {score}%</h1>
        {state === "saving" && <p className="text-gray-600">{t.saving}</p>}
        {state === "err" && <p className="text-red-700">{t.err} <button className="underline font-bold min-h-11" onClick={() => store(score)}>{t.again}</button></p>}
        {wrong.length > 0 && (
          <>
            <h2 className="text-xl font-extrabold mt-3">{t.review}</h2>
            <ul className="border-y border-gray-200 divide-y divide-gray-200">
              {wrong.map((q) => <li key={q[0]} className="py-4 leading-relaxed"><strong className="block">{q[0]}</strong>{q[1][q[2]]}. {q[3]}</li>)}
            </ul>
          </>
        )}
        <div className="flex flex-wrap gap-2.5 mt-2">
          {ok && next && <Link className={MAIN} prefetch={false} href={`/akademia/kursi/${next.id}`}>{t.nextM}: {next.t[lang]}</Link>}
          {ok && progress.c && <Link className={MAIN} prefetch={false} href="/akademia/certifikata">{t.cert}</Link>}
          <button className={ok ? SIDE : MAIN} onClick={begin}>{t.again}</button>
        </div>
      </section>
    );
  }

  const n = picks.length;
  return (
    <section className={box}>
      <p className="text-gray-600 text-[15px]">{t.exam}: {t.q.toLowerCase()} {n + 1} {t.of} {qs.length}</p>
      <h1 className="text-2xl font-extrabold tracking-tight leading-tight text-balance">{qs[n][0]}</h1>
      {qs[n][1].map((o, i) => (
        <button key={o} aria-pressed={pick === i} onClick={() => setPick(i)} className={`min-h-13.5 px-4 py-2.5 rounded-xl border-2 text-left font-medium ${pick === i ? "border-green-700 bg-green-50" : "border-gray-300 bg-white"}`}>{o}</button>
      ))}
      <div><button className={MAIN} disabled={pick === null} onClick={forward}>{n === qs.length - 1 ? t.res : t.fwd}</button></div>
    </section>
  );
}
