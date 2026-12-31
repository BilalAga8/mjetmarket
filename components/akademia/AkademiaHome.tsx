"use client";

import { useLanguage } from "@/lib/lang";
import Link from "next/link";
import { PASS, useProgress } from "@/lib/akademia/progress";
import type { Outline } from "@/lib/akademia/kursi";
import { K, MAIN, SIDE } from "./kursi";
import StoryIntro from "./StoryIntro";

const MODELS = [
  { sq: "Njihu me makinën", en: "Meet the car", href: "/akademia/makina" },
  { sq: "Motori", en: "The engine", href: "/akademia/motori" },
  { sq: "Vaji dhe ftohja", en: "Oil and cooling", href: "/akademia/vaji" },
  { sq: "Karburanti dhe turboja", en: "Fuel and turbo", href: "/akademia/karburanti" },
  { sq: "Bateria dhe ndezja", en: "Battery and ignition", href: "/akademia/bateria" },
  { sq: "Kambio dhe friksioni", en: "Gearbox and clutch", href: "/akademia/kambio" },
  { sq: "Frenat", en: "Brakes", href: "/akademia/frenat" },
  { sq: "Amortizatorët dhe gomat", en: "Suspension and tyres", href: "/akademia/amortizatoret" },
  { sq: "Kroskoti dhe diagnostikimi", en: "Dashboard and diagnostics", href: "/akademia/kroskoti" },
  { sq: "Kontrolli para blerjes", en: "Pre-purchase check", href: "/akademia/kontrolli" },
];

const TEXT = {
  sq: {
    name: "Akademia MjetMarket", title: "Mëso mekanikën e makinës", see: "Shiko temat",
    lead: "Kurs teorik online për ata që duan të njohin zanatin e mekanikut: si punon çdo sistem, ku konsumohet, si matet dhe si e riparon mekaniku.",
    login: "Hyr për të filluar", start: "Fillo kursin", cont: "Vazhdo kursin", free: "Falas. Duhet vetëm një llogari MjetMarket.",
    list: "Programi", lessons: "mësime", exam: "dhe provim", done: "mësime të kryera", models: "Modelet 3D", modelsP: "Rrotulloji me gisht, prek pjesët dhe provo defektet.",
    gloss: "Fjalorthi shqip–anglisht", cert: "Certifikata e përfundimit",
  },
  en: {
    name: "MjetMarket Academy", title: "Learn car mechanics", see: "See the topics",
    lead: "An online theory course for people who want to learn the mechanic's trade: how each system works, where it wears, how it is measured and how a mechanic repairs it.",
    login: "Sign in to start", start: "Start the course", cont: "Continue the course", free: "Free. You only need a MjetMarket account.",
    list: "Programme", lessons: "lessons", exam: "and an exam", done: "lessons done", models: "3D models", modelsP: "Turn them with your finger, tap the parts and try the faults.",
    gloss: "Albanian–English glossary", cert: "Certificate of completion",
  },
};

export default function AkademiaHome({ modules }: { modules: Outline[] }) {
  const { lang } = useLanguage();
  const t = TEXT[lang];
  const { progress, status } = useProgress();
  const all = modules.flatMap((m) => m.lessons.map((l) => ({ m: m.id, l: l.id })));
  const done = all.filter((x) => progress.d.includes(x.l)).length;
  const next = all.find((x) => !progress.d.includes(x.l));
  const go = next ? `/akademia/kursi/${next.m}/${next.l}` : "/akademia/certifikata";

  return (
    <div className="bg-white text-gray-900">
      <StoryIntro />
      <div id="kursi" className="scroll-mt-16 max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-sm font-semibold text-green-700 mb-3">{t.name}</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] mb-4 text-balance">{t.title}</h1>
            <p className="text-gray-700 leading-relaxed mb-6">{t.lead}</p>
            <Link href={go} prefetch={false} className={`${MAIN} w-full sm:w-auto`}>{status === "out" ? t.login : done ? t.cont : t.start}</Link>
            <p className="text-sm text-gray-600 mt-3 min-h-5">{status === "in" && done ? `${done} / ${all.length} ${t.done}` : t.free}</p>
          </div>
          <div className="rounded-2xl overflow-hidden bg-gray-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/akademia/motori.jpg" alt="" width={1000} height={857} className="w-full h-auto" />
          </div>
        </div>

        <h2 className="text-2xl font-extrabold tracking-tight mt-14 mb-4">{t.list}</h2>
        <ol className="border-y border-gray-200 divide-y divide-gray-200">
          {modules.map((m, i) => {
            const n = m.lessons.filter((l) => progress.d.includes(l.id)).length;
            const passed = (progress.p[m.id] ?? 0) >= PASS;
            return (
              <li key={m.id}>
                <Link href={`/akademia/kursi/${m.id}`} prefetch={false} className="flex gap-3 py-5 hover:bg-gray-50 transition-colors">
                  <span className="shrink-0 w-9 text-2xl font-extrabold text-green-700 tabular-nums">{passed ? "✓" : i + 1}</span>
                  <span className="min-w-0">
                    <span className="block text-lg font-bold">{m.t[lang]}</span>
                    <span className="block text-gray-700 leading-relaxed">{m.d[lang]}</span>
                    <span className="block text-sm text-gray-600 mt-1">{n ? `${n} / ${m.lessons.length} ${t.done}` : `${m.lessons.length} ${t.lessons} ${t.exam}`}</span>
                  </span>
                </Link>
                <details className="pl-12 pb-4 -mt-2">
                  <summary className="cursor-pointer py-2 text-sm font-semibold text-green-700">{t.see}</summary>
                  <ul className="list-disc pl-5 text-gray-700 leading-relaxed">
                    {m.lessons.map((l) => <li key={l.id}>{l.t[lang]}</li>)}
                  </ul>
                </details>
              </li>
            );
          })}
        </ol>
        <div className="flex flex-wrap gap-2.5 mt-6">
          <Link href="/akademia/fjalorth" prefetch={false} className={SIDE}>{t.gloss}</Link>
          <Link href="/akademia/certifikata" prefetch={false} className={SIDE}>{t.cert}</Link>
        </div>

        <h2 className="text-2xl font-extrabold tracking-tight mt-14">{t.models}</h2>
        <p className="text-gray-700 mt-1 mb-4">{t.modelsP}</p>
        <ul className="grid sm:grid-cols-2 gap-x-8 border-t border-gray-200">
          {MODELS.map((c) => (
            <li key={c.href} className="border-b border-gray-200">
              <Link href={c.href} prefetch={false} className="flex items-center min-h-13 font-bold hover:text-green-700 transition-colors">{c[lang]}</Link>
            </li>
          ))}
        </ul>
        <p className="text-sm text-gray-600 leading-relaxed mt-10 max-w-2xl">{K[lang].note}</p>
      </div>
    </div>
  );
}
