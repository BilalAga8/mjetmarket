"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/lang";
import StoryIntro from "./StoryIntro";

const CHAPTERS = [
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
    name: "Akademia MjetMarket", title: "Kupto makinën para se ta blesh",
    lead: "Modele 3D që i rrotullon me gisht. Prek një pjesë dhe shiko si punon, në shqip dhe anglisht.",
    start: "Fillo falas", list: "Kapitujt", ready: "Falas",
    ctaT: "Mos u mashtro kur blen makinë", ctaP: "Provo tre makina me defekte të fshehura dhe merr listën e kontrollit për te shitësi.", ctaB: "Hap listën e kontrollit",
  },
  en: {
    name: "MjetMarket Academy", title: "Understand the car before you buy it",
    lead: "3D models you turn with your finger. Tap a part and see how it works, in Albanian and English.",
    start: "Start free", list: "Chapters", ready: "Free",
    ctaT: "Don't get fooled when buying a car", ctaP: "Try three cars with hidden faults and get the checklist for the seller visit.", ctaB: "Open the checklist",
  },
};

export default function AkademiaHome() {
  const { lang } = useLanguage();
  const t = TEXT[lang];
  const other = lang === "sq" ? "en" : "sq";

  return (
    <div className="bg-white">
      <StoryIntro />
      <div id="kursi" className="scroll-mt-16 max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-sm font-semibold text-green-700 mb-3">{t.name}</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-gray-900 mb-4 text-balance">{t.title}</h1>
            <p className="text-gray-600 leading-relaxed mb-6">{t.lead}</p>
            <Link href="/akademia/makina" className="flex sm:inline-flex items-center justify-center min-h-13 px-6 rounded-xl bg-green-700 hover:bg-green-800 text-white font-bold transition-colors">
              {t.start}
            </Link>
          </div>
          <Link href="/akademia/makina" aria-label={t.start} className="block rounded-2xl overflow-hidden bg-gray-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/akademia/motori.jpg" alt="" width={1000} height={857} className="w-full h-auto" />
          </Link>
        </div>

        <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 mt-14 mb-4">{t.list}</h2>
        <ol className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-100">
          {CHAPTERS.map((c, i) => {
            const row = (
              <>
                <span className="w-8 text-xl font-extrabold text-green-700">{i + 1}</span>
                <span className="flex-1 min-w-0">
                  <span className="block font-bold text-gray-900">{c[lang]}</span>
                  <span className="block text-sm text-gray-500">{c[other]}</span>
                </span>
                <span className="text-sm font-semibold text-green-700">{t.ready}</span>
              </>
            );
            const cls = "flex items-center gap-3 px-4 sm:px-5 py-3 min-h-17 bg-green-50 hover:bg-green-100 transition-colors";
            return (
              <li key={c.en}>
                <Link href={c.href} className={cls}>{row}</Link>
              </li>
            );
          })}
        </ol>

        <section className="mt-10 rounded-2xl bg-gray-900 text-white p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2 text-balance">{t.ctaT}</h2>
          <p className="text-gray-300 mb-5 max-w-xl">{t.ctaP}</p>
          <Link href="/akademia/kontrolli" className="inline-grid place-items-center w-full sm:w-auto min-h-13 px-6 rounded-xl bg-green-500 hover:bg-green-400 text-green-950 font-bold transition-colors">{t.ctaB}</Link>
        </section>
      </div>
    </div>
  );
}
