"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/lang";
import { PASS, useProgress } from "@/lib/akademia/progress";
import type { Outline } from "@/lib/akademia/kursi";
import { K, SIDE } from "./kursi";

export default function ModuleView({ module: m, n, total, models }: { module: Outline; n: number; total: number; models: [string, string][] }) {
  const { lang } = useLanguage();
  const t = K[lang];
  const { progress } = useProgress();
  const passed = (progress.p[m.id] ?? 0) >= PASS;
  const row = "flex items-center gap-3 min-h-17 py-3 hover:bg-gray-50 transition-colors";

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 text-gray-900">
      <Link href="/akademia#kursi" className="inline-flex items-center min-h-11 font-semibold text-green-700">← {t.all}</Link>
      <p className="text-gray-600 text-[15px] mt-1">{t.module} {n} {t.of} {total}</p>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mt-1 text-balance">{lang === "sq" ? m.t : m.en}</h1>
      <p className="mt-3 text-lg text-gray-700 leading-relaxed">{t.only || m.d}</p>
      <ol className="mt-7 border-y border-gray-200 divide-y divide-gray-200">
        {m.lessons.map((l, i) => {
          const done = progress.d.includes(l.id);
          return (
            <li key={l.id}>
              <Link href={`/akademia/kursi/${m.id}/${l.id}`} prefetch={false} className={row}>
                <span className="w-8 text-xl font-extrabold text-green-700">{done ? "✓" : i + 1}</span>
                <span className="flex-1"><span className="block font-bold">{l.t}</span><span className="block text-sm text-gray-600">{done ? t.isDone : t.level[l.level]}</span></span>
              </Link>
            </li>
          );
        })}
        <li>
          <Link href={`/akademia/kursi/${m.id}/provim`} prefetch={false} className={row}>
            <span className="w-8 text-xl font-extrabold text-green-700">{passed ? "✓" : "%"}</span>
            <span className="flex-1"><span className="block font-bold">{t.exam}</span><span className="block text-sm text-gray-600">{passed ? `${t.passed}: ${progress.p[m.id]}%` : `${lang === "sq" ? "Kalohet me" : "Pass mark"}: ${PASS}%`}</span></span>
          </Link>
        </li>
      </ol>
      {models.length > 0 && (
        <>
          <h2 className="text-xl font-extrabold mt-9 mb-3">{t.models}</h2>
          <div className="flex flex-wrap gap-2.5">{models.map(([name, href]) => <Link key={href} href={href} prefetch={false} className={SIDE}>{name}</Link>)}</div>
        </>
      )}
    </div>
  );
}
