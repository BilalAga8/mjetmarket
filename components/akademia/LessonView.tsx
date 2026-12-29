"use client";

import { useLanguage } from "@/lib/lang";
import { useState } from "react";
import Link from "next/link";
import { useProgress } from "@/lib/akademia/progress";
import type { ModelLink } from "@/lib/akademia/kursi";
import type { Both, Lesson, Q } from "@/lib/akademia/kursi/types";
import { K, MAIN, SIDE } from "./kursi";

type Props = { lesson: Both<Lesson>; module: { id: string; t: Both<string>; n: number; models: ModelLink[] }; n: number; total: number; next: { id: string; t: Both<string> } | null };

function Question({ q, yes, no }: { q: Q; yes: string; no: string }) {
  const [text, options, ok, why] = q;
  const [pick, setPick] = useState<number | null>(null);
  return (
    <div className="grid gap-2.5">
      <h3 className="font-bold text-lg leading-snug">{text}</h3>
      {options.map((o, i) => (
        <button key={o} disabled={pick !== null} onClick={() => setPick(i)} className={`min-h-12 px-4 py-2.5 rounded-xl border-2 text-left font-medium ${pick !== null && i === ok ? "border-green-700 bg-green-50" : i === pick ? "border-red-700 bg-red-50" : "border-gray-300 bg-white"}`}>{o}</button>
      ))}
      <p aria-live="polite" className="leading-relaxed">{pick !== null && <><strong>{pick === ok ? yes : no}</strong> {why}</>}</p>
    </div>
  );
}

export default function LessonView({ lesson, module: m, n, total, next }: Props) {
  const { lang } = useLanguage();
  const t = K[lang];
  const l = lesson[lang];
  const { progress, save, status } = useProgress();
  const [state, setState] = useState<"" | "saving" | "err">("");
  const isDone = progress.d.includes(l.id);
  const [ticked, setTicked] = useState(false);
  const h2 = "text-2xl font-extrabold tracking-tight mb-3";

  async function finish() {
    setState("saving");
    const ok = await save((p) => ({ ...p, d: p.d.includes(l.id) ? p.d : [...p.d, l.id] })).catch(() => false);
    setState(ok ? "" : "err");
  }

  async function agree() {
    setState("saving");
    const ok = await save((p) => ({ ...p, a: p.a ?? new Date().toISOString() })).catch(() => false);
    setState(ok ? "" : "err");
  }

  if (!progress.a) return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid gap-5 text-gray-900 min-h-[60svh] content-start">
      <p className="text-gray-600 text-[15px]">{t.lesson} {n} {t.of} {total}: {l.t}</p>
      {status === "in" && (
        <>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{t.agreeT}</h1>
          <p className="text-lg text-gray-700 leading-relaxed">{t.note}</p>
          <label className="flex gap-3 items-start min-h-11 font-bold leading-snug cursor-pointer"><input type="checkbox" checked={ticked} onChange={(e) => setTicked(e.target.checked)} className="mt-0.5 w-6 h-6 shrink-0 accent-green-700" />{t.agree}</label>
          <div><button className={MAIN} disabled={!ticked || state === "saving"} onClick={agree}>{state === "saving" ? t.saving : t.go}</button></div>
          <p aria-live="polite" className="text-red-700">{state === "err" && t.err}</p>
        </>
      )}
    </section>
  );

  return (
    <article className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid gap-10 text-gray-900 [&_li]:leading-relaxed">
      <header>
        <Link href={`/akademia/kursi/${m.id}`} className="inline-flex items-center min-h-11 font-semibold text-green-700">← {t.module} {m.n}: {m.t[lang]}</Link>
        <p className="text-gray-600 text-[15px] mt-1">{t.lesson} {n} {t.of} {total} · {t.level[l.level]}</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mt-1 text-balance">{l.t}</h1>
        <p className="mt-2 text-sm text-gray-600">{t.short}</p>
        <p className="mt-3 text-lg text-gray-700 leading-relaxed"><strong>{t.goal}:</strong> {l.goal}</p>
      </header>

      <section>
        <h2 className={h2}>{t.how}</h2>
        <div className="grid gap-3 text-gray-700 leading-relaxed">{l.how.map((p) => <p key={p}>{p}</p>)}</div>
        {m.models.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2.5">
            {m.models.map(({ name, href }) => <Link key={href} href={href} prefetch={false} className={SIDE}>{name[lang]}</Link>)}
          </div>
        )}
      </section>

      <section>
        <h2 className={h2}>{t.wear}</h2>
        <ul className="border-y border-gray-200 divide-y divide-gray-200">
          {l.wear.map(([part, why, sign, check]) => (
            <li key={part} className="py-4">
              <h3 className="font-bold text-lg">{part}</h3>
              <dl className="mt-1 grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1 text-gray-700">
                <dt className="text-gray-500">{t.why}</dt><dd>{why}</dd>
                <dt className="text-gray-500">{t.sign}</dt><dd>{sign}</dd>
                <dt className="text-gray-500">{t.check}</dt><dd>{check}</dd>
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl bg-amber-50 border border-amber-300 p-5">
        <h2 className="text-xl font-extrabold mb-1.5">{t.safe}</h2>
        <p className="leading-relaxed">{l.safe}</p>
      </section>

      <section>
        <h2 className={h2}>{t.fix}</h2>
        <p className="font-bold text-lg mb-1">{l.fixT}</p>
        <p className="text-gray-700 mb-4 leading-relaxed"><strong>{t.tools}:</strong> {l.tools.map((x, i) => (i && !/^[A-ZÇË]{2}/.test(x) ? x[0].toLowerCase() + x.slice(1) : x)).join(", ")}.</p>
        <ol className="grid gap-3">
          {l.fix.map((s, i) => (
            <li key={s} className="flex gap-3"><span className="shrink-0 w-7 text-lg font-extrabold text-green-700 tabular-nums">{i + 1}</span><span className="text-gray-800">{s}</span></li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl bg-gray-900 text-white p-5 sm:p-7">
        <h2 className="text-2xl font-extrabold tracking-tight mb-2">{t.kase}</h2>
        <p className="leading-relaxed">{l.caseQ}</p>
        <p className="text-gray-300 text-sm mt-3">{t.think}</p>
        <details className="mt-3 group">
          <summary className="cursor-pointer inline-flex items-center min-h-12 px-5 rounded-xl bg-green-500 text-green-950 font-bold list-none group-open:hidden">{t.show}</summary>
          <p className="leading-relaxed border-t border-gray-700 pt-3">{l.caseA}</p>
        </details>
      </section>

      <section>
        <h2 className={h2}>{t.task}</h2>
        <p className="text-gray-700 leading-relaxed">{l.task}</p>
      </section>

      <section className="grid gap-6">
        <h2 className="text-2xl font-extrabold tracking-tight">{t.quiz}</h2>
        {l.quiz.map((q, i) => <Question key={i} q={q} yes={t.yes} no={t.no} />)}
      </section>

      <footer className="grid gap-4 border-t border-gray-200 pt-6">
        <div className="flex flex-wrap gap-2.5">
          {isDone ? <p className="inline-flex items-center min-h-13 pr-3 font-bold text-green-700">✓ {t.isDone}</p>
            : <button className={MAIN} disabled={status !== "in" || state === "saving"} onClick={finish}>{state === "saving" ? t.saving : t.done}</button>}
          <Link prefetch={false} className={isDone ? MAIN : SIDE} href={next ? `/akademia/kursi/${m.id}/${next.id}` : `/akademia/kursi/${m.id}/provim`}>{next ? `${t.next}: ${next.t[lang]}` : t.exam}</Link>
        </div>
        <p aria-live="polite" className="text-red-700">{state === "err" && t.err}</p>
        <p className="text-sm text-gray-600 leading-relaxed">{t.note}</p>
      </footer>
    </article>
  );
}
