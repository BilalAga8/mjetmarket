"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/lang";
import { PASS, useProgress } from "@/lib/akademia/progress";
import { K, MAIN } from "./kursi";

export default function CertificateView({ modules }: { modules: { id: string; t: string }[] }) {
  const { lang } = useLanguage();
  const sq = lang === "sq";
  const { progress, name, status } = useProgress();
  const left = modules.filter((m) => (progress.p[m.id] ?? 0) < PASS);
  const box = "max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 text-gray-900";
  if (status === "load") return <div className={box}><p>{sq ? "Po hapet…" : "Opening…"}</p></div>;

  if (left.length) return (
    <div className={box}>
      <Link href="/akademia#kursi" className="inline-flex items-center min-h-11 font-semibold text-green-700">← {K[lang].all}</Link>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">{sq ? "Certifikata e përfundimit" : "Certificate of completion"}</h1>
      <p className="mt-3 text-lg text-gray-700 leading-relaxed">{sq ? `Hapet kur t'i kalosh të gjitha provimet. Të mbeten ${left.length} nga ${modules.length}.` : `It opens once you pass every exam. ${left.length} of ${modules.length} left.`}</p>
      <ul className="mt-6 border-y border-gray-200 divide-y divide-gray-200">
        {left.map((m) => <li key={m.id}><Link prefetch={false} href={`/akademia/kursi/${m.id}/provim`} className="flex items-center min-h-13 font-bold hover:bg-gray-50">{m.t}</Link></li>)}
      </ul>
    </div>
  );

  const avg = Math.round(modules.reduce((s, m) => s + progress.p[m.id], 0) / modules.length);
  return (
    <div className={box}>
      {/* Në letër del vetëm certifikata */}
      <style>{`@media print { body * { visibility: hidden } #certifikata, #certifikata * { visibility: visible } #certifikata { position: absolute; inset: 0 0 auto 0 } }`}</style>
      <div id="certifikata" className="border-4 border-green-700 rounded-2xl p-7 sm:p-12 text-center">
        <p className="font-extrabold text-xl">Mjet<span className="text-green-700">Market</span> Akademia</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-6 text-balance">Certifikatë përfundimi</h1>
        <p className="mt-6 text-gray-700">I jepet</p>
        <p className="text-2xl sm:text-3xl font-extrabold mt-1">{name || "Nxënësit"}</p>
        <p className="mt-6 text-gray-700 leading-relaxed">për përfundimin e kursit online të mekanikës së makinave, me {modules.length} module dhe rezultat mesatar {avg}% në provime.</p>
        <p className="mt-6 font-bold">{progress.c?.split("-").reverse().join(".")}</p>
        <p className="mt-6 text-sm text-gray-600 leading-relaxed">Vërteton përfundimin e një kursi online. Nuk është licencë profesionale dhe nuk zëvendëson trajnimin praktik ose certifikimin për tension të lartë dhe gaz kondicioneri.</p>
      </div>
      <button className={`${MAIN} mt-6`} onClick={() => window.print()}>{sq ? "Printo ose ruaje si PDF" : "Print or save as PDF"}</button>
    </div>
  );
}
