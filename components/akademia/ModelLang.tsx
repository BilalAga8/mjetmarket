"use client";

import { useSyncExternalStore } from "react";
import { langStore, serverLang, type Lang } from "@/lib/lang";

// Gjuha e modeleve 3D zgjidhet veçmas, që menuja dhe kursi të mbeten shqip.
const store = langStore("lang3d");

export function useModelLang() {
  return { lang: useSyncExternalStore(store.subscribe, store.get, serverLang) };
}

const OPTIONS: [Lang, string][] = [["sq", "Shqip"], ["en", "English"]];

export default function ModelLangSwitch() {
  const { lang } = useModelLang();
  return (
    <div role="group" aria-label={lang === "sq" ? "Gjuha e modelit" : "Model language"} className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-gray-800">
      {OPTIONS.map(([id, name]) => (
        <button key={id} lang={id} aria-pressed={lang === id} onClick={() => store.set(id)} className={`min-h-11 rounded-lg font-bold transition-colors ${lang === id ? "bg-white text-gray-900" : "text-gray-300 hover:text-white"}`}>{name}</button>
      ))}
    </div>
  );
}
