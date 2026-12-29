"use client";

import { useLanguage, type Lang } from "@/lib/lang";

/** Modelet 3D ndjekin gjuhën e gjithë faqes. */
export const useModelLang = useLanguage;
const OPTIONS: [Lang, string][] = [["sq", "Shqip"], ["en", "English"]];

export default function ModelLangSwitch({ light = false }: { light?: boolean }) {
  const { lang, setLang } = useLanguage();
  const on = light ? "bg-green-700 text-white" : "bg-white text-gray-900";
  const off = light ? "text-gray-700 hover:text-gray-900" : "text-gray-300 hover:text-white";
  return (
    <div role="group" aria-label={lang === "sq" ? "Gjuha" : "Language"} className={`grid grid-cols-2 gap-1 p-1 rounded-xl ${light ? "bg-gray-100 w-full sm:w-64" : "bg-gray-800"}`}>
      {OPTIONS.map(([id, name]) => (
        <button key={id} lang={id} aria-pressed={lang === id} onClick={() => setLang(id)} className={`min-h-11 rounded-lg font-bold transition-colors ${lang === id ? on : off}`}>{name}</button>
      ))}
    </div>
  );
}
