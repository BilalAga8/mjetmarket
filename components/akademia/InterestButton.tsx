"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/lang";

const TEXT = {
  sq: { btn: "Dua kursin e plotë", ok: "Faleminderit, e shënuam! Kursi i plotë nuk është gati ende." },
  en: { btn: "I want the full course", ok: "Thank you, noted! The full course is not ready yet." },
};

type Gtag = (cmd: "event", name: string, params: Record<string, string>) => void;

/** Numëron interesin për kursin te Google Analytics, vetëm në faqen e vërtetë. */
export default function InterestButton({ place }: { place: string }) {
  const { lang } = useLanguage();
  const [done, setDone] = useState(false);

  function click() {
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    if (window.location.hostname === "www.mjetmarket.com") gtag?.("event", "akademia_dua_kursin", { place });
    setDone(true);
  }

  return (
    <div aria-live="polite">
      {done ? (
        <p className="min-h-13 flex items-center font-semibold text-green-300">{TEXT[lang].ok}</p>
      ) : (
        <button onClick={click} className="w-full sm:w-auto min-h-13 px-6 rounded-xl bg-green-500 hover:bg-green-400 text-green-950 font-bold transition-colors">
          {TEXT[lang].btn}
        </button>
      )}
    </div>
  );
}
