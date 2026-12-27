"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/lang";

const GAP = 1000; // largësia mes ndalesave në vizatim
const SKY = ["#f4b58a", "#9fd3e6", "#9fd3e6", "#b4d9e2", "#f0a566"];

const TEXT = {
  sq: {
    kicker: "Histori e vërtetë", next: "Vazhdo rrugën", back: "Kthehu", skip: "Kalo te kursi", start: "Fillo me motorin",
    alt: "Vizatim i makinës së parë me tre rrota, me Bertha Benz dhe dy djemtë e saj në rrugë",
    stops: [
      ["Në gusht 1888, një grua mori makinën e burrit pa i thënë.", "Bertha Benz u nis në agim nga Mannheimi, me dy djemtë e saj. Donte të shkonte te e ëma, në një qytet tjetër. Askush nuk kishte bërë ende një rrugë kaq të gjatë me makinë."],
      ["Makinën e kishte shpikur burri i saj.", "Karl Benz kërkoi patentën më 29 janar 1886. Kishte tre rrota, timon si dorezë dhe më pak se një kuaj-fuqi. Njerëzit nuk ishin të bindur se u duhej."],
      ["Rrugës mbaroi karburanti. Ndaloi në farmaci.", "Pika karburanti nuk ekzistonin. Ajo bleu ligroinë, një lëng për pastrim. Farmacia në Wiesloch njihet sot si pika e parë e karburantit në botë."],
      ["U bllokua tubi i karburantit. E hapi me gjilpërën e kapelës.", "Kur u dëmtua edhe një tel i ndezjes, e izoloi me llastikun e çorapes. Mekanikë makinash nuk kishte ende, ndaj duhej ta gjente vetë zgjidhjen."],
      ["Mbërriti, rreth 100 kilometra më larg.", "Udhëtimi i saj tregoi se makina ishte e dobishme vërtet. Bertha e kuptonte makinën që ngiste. Po ti, a e kupton tënden?"],
    ],
  },
  en: {
    kicker: "A true story", next: "Keep driving", back: "Back", skip: "Go to the course", start: "Start with the engine",
    alt: "Drawing of the first three-wheeled car on the road, with Bertha Benz and her two sons",
    stops: [
      ["In August 1888, a woman took her husband's car without telling him.", "Bertha Benz left Mannheim at dawn with her two sons. She wanted to visit her mother in another town. Nobody had ever driven a car that far."],
      ["Her husband had invented the car.", "Karl Benz applied for the patent on 29 January 1886. It had three wheels, a handle for steering and less than one horsepower. People were not convinced they needed it."],
      ["The fuel ran out on the way. She stopped at a pharmacy.", "There were no fuel stations. She bought ligroin, a cleaning fluid. The pharmacy in Wiesloch is known today as the world's first fuel station."],
      ["The fuel line got blocked. She cleared it with her hat pin.", "When an ignition wire wore out too, she insulated it with her garter. There were no car mechanics yet, so she had to find her own way."],
      ["She arrived, about 100 kilometres away.", "Her trip showed that the car was really useful. Bertha understood the car she was driving. Do you understand yours?"],
    ],
  },
};

function Wheel({ x, y, r, turn }: { x: number; y: number; r: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="story-move" style={{ transform: `rotate(${turn}deg)` }}>
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x2={0} y2={-r + 2} transform={`rotate(${i * 30})`} stroke="#c9a24a" strokeWidth={1.6} />
        ))}
        <circle r={r} fill="none" stroke="#1f2937" strokeWidth={5} />
        <circle r={r - 4} fill="none" stroke="#c9a24a" strokeWidth={2} />
        <circle r={5} fill="#1f2937" />
      </g>
    </g>
  );
}

function House({ x, w, h, wall, roof }: { x: number; w: number; h: number; wall: string; roof: string }) {
  return (
    <g transform={`translate(${x} 250)`}>
      <rect x={0} y={-h} width={w} height={h} fill={wall} />
      <path d={`M-10 ${-h}L${w / 2} ${-h - 46}L${w + 10} ${-h}Z`} fill={roof} />
      {[0.18, 0.62].map((f) => <rect key={f} x={w * f} y={-h + 18} width={w * 0.2} height={26} fill="#fff3c4" stroke="#5b4636" strokeWidth={2} />)}
      <rect x={w * 0.42} y={-42} width={w * 0.18} height={42} fill="#5b4636" />
    </g>
  );
}

function Tree({ x, s = 1 }: { x: number; s?: number }) {
  return (
    <g transform={`translate(${x} 250) scale(${s})`}>
      <rect x={-4} y={-34} width={8} height={34} fill="#6b4a32" />
      <path d="M0 -118L30 -62H-30ZM0 -90L36 -28H-36Z" fill="#2f6b4a" />
    </g>
  );
}

export default function StoryIntro() {
  const { lang } = useLanguage();
  const t = TEXT[lang];
  const [stop, setStop] = useState(0);
  const last = t.stops.length - 1;
  const [title, text] = t.stops[stop];

  return (
    <section className="bg-gray-900 text-white">
      <style>{`.story-move{transition:transform 2.2s cubic-bezier(.45,.05,.3,1)}@media(prefers-reduced-motion:reduce){.story-move,.story-sky{transition:none!important}}`}</style>
      <div className="story-sky relative h-75 overflow-hidden" style={{ background: SKY[stop], transition: "background-color 2s" }}>
        <svg role="img" aria-label={t.alt} width={600} height={300} viewBox="0 0 600 300" className="absolute left-1/2 top-0 -translate-x-1/2 max-w-none overflow-visible">
          <g className="story-move" style={{ transform: `translateX(${-stop * GAP * 0.35}px)` }}>
            {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={-900 + i * 340} cy={262} rx={270} ry={i % 2 ? 92 : 64} fill={i % 2 ? "#6f9f7c" : "#7fae88"} />)}
          </g>
          <rect x={-3000} y={249} width={6600} height={60} fill="#8a7a5c" />
          <g className="story-move" style={{ transform: `translateX(${-stop * GAP}px)` }}>
            {Array.from({ length: 34 }, (_, i) => -900 + i * 190).filter((x) => { const d = ((x % GAP) + GAP) % GAP; return d < 60 || d > 620; }).map((x, i) => <Tree key={x} x={x} s={0.75 + (i % 3) * 0.16} />)}
            <House x={400} w={120} h={92} wall="#e9d8bd" roof="#8f3f2f" />
            <House x={70} w={96} h={78} wall="#d9c2a0" roof="#6d3529" />

            <g transform={`translate(${GAP + 378} 22)`}>
              <rect width={104} height={126} rx={3} fill="#fbf4e0" stroke="#5b4636" strokeWidth={2} />
              <text x={52} y={26} textAnchor="middle" fontSize={14} fontWeight={700} fill="#3b2f25">PATENT</text>
              <text x={52} y={46} textAnchor="middle" fontSize={13} fill="#3b2f25">Nr. 37435</text>
              <circle cx={36} cy={86} r={15} fill="none" stroke="#3b2f25" strokeWidth={2} /><circle cx={74} cy={91} r={10} fill="none" stroke="#3b2f25" strokeWidth={2} />
              <path d="M36 86H60L74 91M66 66L74 91M28 66H48V80" fill="none" stroke="#3b2f25" strokeWidth={2} />
              <text x={52} y={117} textAnchor="middle" fontSize={13} fontWeight={700} fill="#3b2f25">1886</text>
            </g>

            <g transform={`translate(${2 * GAP + 342} 250)`}>
              <rect y={-150} width={150} height={150} fill="#f1e6d0" />
              <path d="M-10 -150H160L142 -186H8Z" fill="#8f3f2f" />
              <rect x={8} y={-112} width={134} height={26} fill="#1f5c45" />
              <text x={75} y={-93} textAnchor="middle" fontSize={17} fontWeight={700} fill="#fff">APOTHEKE</text>
              <rect x={16} y={-72} width={58} height={50} fill="#fff3c4" stroke="#5b4636" strokeWidth={2} />
              <path d="M30 -28v-16h10v16zM50 -28v-22h10v22z" fill="#1f5c45" />
              <rect x={92} y={-74} width={38} height={74} fill="#5b4636" />
            </g>

            <g transform={`translate(${3 * GAP + 424} 78)`}>
              <circle r={60} fill="#fff" stroke="#5b4636" strokeWidth={3} />
              <path d="M-59 14H4M-57 30H4M22 14H57M22 30H51" stroke="#9a6a2f" strokeWidth={4} />
              <rect x={4} y={9} width={18} height={26} rx={3} fill="#6b7280" />
              <path d="M34 -38L-8 22" stroke="#374151" strokeWidth={3} strokeLinecap="round" /><circle cx={36} cy={-41} r={8} fill="#b3372f" />
            </g>

            <House x={4 * GAP + 395} w={120} h={92} wall="#f3dfb8" roof="#4c5f78" />
            <House x={4 * GAP + 60} w={100} h={84} wall="#e2c9a0" roof="#8f3f2f" />
            {Array.from({ length: 60 }, (_, i) => <rect key={i} x={-900 + i * 110} y={274} width={46} height={5} rx={2} fill="#b3a27f" />)}
          </g>

          {/* Makina e parë, me tre rrota */}
          <g>
            <ellipse cx={300} cy={254} rx={112} ry={6} fill="#00000030" />
            <Wheel x={252} y={205} r={44} turn={stop * 1300} />
            <path d="M205 200H318Q345 200 352 186L366 220" fill="none" stroke="#1f2937" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx={212} cy={186} rx={34} ry={9} fill="#374151" /><rect x={204} y={160} width={18} height={24} rx={3} fill="#8a6a2c" />
            <path d="M232 158H312V170H232Z" fill="#5a2f1f" /><path d="M232 162L224 116H234L244 158Z" fill="#7a3f29" />
            <path d="M240 170V198M304 170V198" stroke="#1f2937" strokeWidth={4} />
            <path d="M352 186V136M352 136H332" stroke="#1f2937" strokeWidth={4} strokeLinecap="round" fill="none" />
            {/* dy djemtë */}
            {([[8, -9, "#6b7f4f", "#2f2a26"], [-14, 0, "#3f5a7a", "#5a4330"]] as const).map(([x, y, coat, cap]) => (
              <g key={x} transform={`translate(${x} ${y})`}>
                <path d="M238 158Q236 112 252 110Q268 112 268 158Z" fill={coat} /><circle cx={253} cy={97} r={12} fill="#e8bd97" /><path d="M239 95Q240 81 254 81Q267 82 268 93L274 96H240Z" fill={cap} />
              </g>
            ))}
            {/* Bertha */}
            <g transform="translate(7 0)">
            <path d="M266 160Q262 104 284 102Q304 104 306 146L322 196H286Z" fill="#7d2f45" /><path d="M292 118L328 136" stroke="#7d2f45" strokeWidth={9} strokeLinecap="round" /><circle cx={329} cy={136} r={5} fill="#e8bd97" />
            <circle cx={286} cy={87} r={13} fill="#e8bd97" /><path d="M273 88Q270 74 286 74Q298 74 299 82Z" fill="#5a3a24" />
            <ellipse cx={287} cy={76} rx={25} ry={5} fill="#f2e2c4" /><path d="M274 75Q275 60 287 60Q299 60 300 75Z" fill="#f2e2c4" /><path d="M274 73H300" stroke="#7d2f45" strokeWidth={4} /><path d="M268 60L306 78" stroke="#374151" strokeWidth={1.5} /><circle cx={267} cy={59.5} r={3} fill="#b3372f" />
            </g>
            <Wheel x={366} y={218} r={31} turn={stop * 1845} />
          </g>
        </svg>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-5 pb-8">
        <div className="flex items-center gap-3 text-sm text-gray-300 mb-5" aria-hidden="true">
          <span>Mannheim</span>
          <span className="relative flex-1 h-1 rounded bg-gray-700">
            <span className="story-sky absolute inset-y-0 left-0 rounded bg-green-500" style={{ width: `${(stop / last) * 100}%`, transition: "width 2.2s" }} />
          </span>
          <span>Pforzheim</span>
        </div>
        <div aria-live="polite" className="min-h-68 sm:min-h-48">
          <p className="text-sm font-semibold text-green-400 mb-2">{t.kicker}</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.1] mb-3 text-balance">{title}</h2>
          <p className="text-gray-300 leading-relaxed">{text}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 mt-4">
          {stop < last ? (
            <button onClick={() => setStop(stop + 1)} className="min-h-13 px-6 rounded-xl bg-green-500 hover:bg-green-400 text-green-950 font-bold transition-colors">{t.next}</button>
          ) : (
            <Link href="/akademia/motori" className="min-h-13 px-6 rounded-xl bg-green-500 hover:bg-green-400 text-green-950 font-bold transition-colors grid place-items-center">{t.start}</Link>
          )}
          {stop > 0 && <button onClick={() => setStop(stop - 1)} className="min-h-13 px-4 rounded-xl border border-gray-600 font-semibold">{t.back}</button>}
          <a href="#kursi" className="min-h-13 px-3 grid place-items-center text-gray-300 underline underline-offset-4">{t.skip}</a>
        </div>
      </div>
    </section>
  );
}
