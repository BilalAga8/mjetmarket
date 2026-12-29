"use client";

import { useLanguage } from "@/lib/lang";
import { useState } from "react";
import Link from "next/link";
import { FJALORTH } from "@/lib/akademia/kursi/fjalorth";
import { K } from "./kursi";

const plain = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export default function GlossaryView() {
  const { lang } = useLanguage();
  const sq = lang === "sq";
  const [find, setFind] = useState("");
  const rows = FJALORTH.filter((r) => plain(r.join(" ")).includes(plain(find.trim())));
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 text-gray-900">
      <Link href="/akademia#kursi" className="inline-flex items-center min-h-11 font-semibold text-green-700">← {K[lang].all}</Link>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">{sq ? "Fjalorthi i mekanikut" : "Mechanic's glossary"}</h1>
      <p className="mt-3 text-gray-700 leading-relaxed">{sq ? "Fjala shqip, si thuhet shpesh në punishte dhe fjala anglisht që gjen te katalogët." : "The Albanian word, what workshops often say, and the English word used in catalogues."}</p>
      <label className="block mt-6 font-bold" htmlFor="kerko-fjale">{sq ? "Kërko një fjalë" : "Search a word"}</label>
      <input id="kerko-fjale" value={find} onChange={(e) => setFind(e.target.value)} className="mt-1.5 w-full min-h-13 px-4 rounded-xl border-2 border-gray-300 focus:border-green-700 outline-none text-base" />
      <ul className="mt-5 border-y border-gray-200 divide-y divide-gray-200">
        {rows.map(([a, b, c, d, e]) => (
          <li key={a} className="py-3.5 leading-relaxed">
            <p><strong className="text-lg">{sq ? a : c}</strong> <span lang={sq ? "en" : "sq"} className="text-gray-600">{sq ? c : a}</span></p>
            <p className="text-gray-700">{sq ? d : e}</p>
            <p className="text-sm text-gray-600">{sq ? "Në punishte" : "In the workshop"}: {b}</p>
          </li>
        ))}
      </ul>
      {rows.length === 0 && <p className="py-6 text-gray-700">{sq ? "Kjo fjalë nuk është ende në fjalorth." : "This word is not in the glossary yet."}</p>}
    </div>
  );
}
