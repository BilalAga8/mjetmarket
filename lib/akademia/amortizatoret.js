// Kapitulli 8: Amortizatorët dhe gomat. Tekstet, shqip dhe anglisht.
export const T8 = {
  sq: {
    chap: 'Modeli 3D 8 nga 10', title: 'Amortizatorët dhe gomat', lead: 'Kalo mbi gropë me amortizator të mirë dhe me një të konsumuar. Pastaj luaj me presionin dhe thellësinë e gomës.',
    hit: 'Kalo mbi gropë', good: 'Amortizator i mirë', worn: 'I konsumuar', swings: 'Lëkundje', trace: 'Si lëkundet karroceria', bar: 'Presioni', depth: 'Thellësia e gomës', dry: 'Rrugë e thatë', wet: 'Rrugë me ujë',
    foot: 'Ku mbështetet goma', wetStop: 'Frenimi në ujë', readT: 'Lexo gomën para se të blesh', readN: 'Vendet e errëta tregojnë ku është ngrënë goma.', checkT: 'Provo makinën në 5 minuta',
    nextN: 'Kroskoti dhe diagnostikimi', show: 'Ma trego te rrota',
    note: 'Model i thjeshtuar: lëvizja tregohet më ngadalë se në të vërtetë dhe 2,3 bar është vetëm shembull. Metrat në ujë janë të rrumbullakosura nga një provë e Auto Bild e botuar nga Continental në 2019, me VW Golf dhe goma Continental në rrugë shumë të lagur.',
  },
  en: {
    chap: '3D model 8 of 10', title: 'Suspension and tyres', lead: 'Drive over a pothole with a good shock absorber and with a worn one. Then play with tyre pressure and tread depth.',
    hit: 'Hit the pothole', good: 'Good shock absorber', worn: 'Worn', swings: 'Bounces', trace: 'How the body bounces', bar: 'Pressure', depth: 'Tread depth', dry: 'Dry road', wet: 'Water on the road',
    foot: 'Where the tyre rests', wetStop: 'Braking in water', readT: 'Read the tyre before you buy', readN: 'The dark places show where the tyre has worn away.', checkT: 'Test the car in 5 minutes',
    nextN: 'Dashboard and diagnostics', show: 'Show me on the wheel',
    note: 'Simplified model: the motion is slower than in reality and 2.3 bar is only an example. The metres in water are rounded from an Auto Bild test published by Continental in 2019, with a VW Golf on Continental tyres on a very wet road.',
  },
};
/** Metrat e frenimit në ujë sipas thellësisë: nga 80 dhe nga 120 km/h. @type {Record<string, [number, number]>} */
export const WET_STOP = { '8': [26, 59], '3': [31, 124], '1.6': [36, 155] };

/** Sa rëndon secila nga 5 brezat e gomës, 0–1. @param {number} bar */
export function ribLoad(bar) {
  const d = Math.max(-1, Math.min(1, bar < 2.3 ? (bar - 2.3) / 1.1 : (bar - 2.3) / 1.2));
  return [-0.45, 0.1, 0.45, 0.1, -0.45].map((k) => Math.max(0.08, Math.min(1, 0.55 + d * k * (d < 0 ? 1.05 : 1))));
}
/** @param {{ shock: string, moving: boolean, bar: number, mm: number, wet: boolean }} s */
export function rideState(s) {
  if (s.wet && s.mm < 2) return 'aqua';
  if (s.moving) return s.shock === 'worn' ? 'wornMove' : 'goodMove';
  if (s.bar <= 1.8) return 'low';
  if (s.bar >= 2.9) return 'high';
  if (s.shock === 'worn') return 'worn';
  if (s.mm < 2) return 'bald';
  if (s.wet) return s.mm < 4 ? 'wet3' : 'wet';
  return 'ok';
}
export const RIDE_STATES = {
  ok: { sq: ['Goma ndjek rrugën', 'Susta mban peshën, amortizatori e qetëson lëkundjen. Shtyp "Kalo mbi gropë" dhe shiko karrocerinë.'], en: ['The tyre follows the road', 'The spring carries the weight, the shock absorber calms the bouncing. Press "Hit the pothole" and watch the body.'] },
  goodMove: { sq: ['Lëkundja ndalet shpejt', 'Pistoni shtyn vajin nëpër vrima të vogla. Kjo e kthen lëkundjen në nxehtësi dhe goma mbetet në rrugë.'], en: ['The bouncing stops quickly', 'The piston pushes oil through small holes. This turns the bouncing into heat and the tyre stays on the road.'] },
  wornMove: { bad: true, sq: ['Makina vazhdon të lëkundet', 'Vaji ka rrjedhur dhe susta nuk ka kush ta ndalë. Kur goma rëndon më pak mbi rrugë, makina frenon dhe kthehet më keq.'], en: ['The car keeps bouncing', 'The oil has leaked and nothing stops the spring. When the tyre presses less on the road, the car brakes and turns worse.'] },
  worn: { bad: true, sq: ['Amortizator i konsumuar', 'Shiko njollën e vajit mbi tub. Shtyp "Kalo mbi gropë" dhe numëro lëkundjet.'], en: ['Worn shock absorber', 'Look at the oil stain on the tube. Press "Hit the pothole" and count the bounces.'] },
  low: { bad: true, sq: ['Pak ajër', 'Goma mbështetet te anët dhe përkulet shumë. Nxehet, ha më shumë karburant dhe mund të pëlcasë në autostradë.'], en: ['Too little air', 'The tyre rests on its edges and flexes a lot. It heats up, uses more fuel and can burst on the motorway.'] },
  high: { bad: true, sq: ['Shumë ajër', 'Goma mbështetet vetëm në mes. Kap më pak rrugë dhe çdo gropë ndihet më fort.'], en: ['Too much air', 'The tyre rests only on its middle. It grips less road and every pothole feels harder.'] },
  wet: { sq: ['Kanalet e nxjerrin ujin', 'Uji futet në kanalet e gomës dhe del anash e prapa. Kështu goma prek rrugën.'], en: ['The grooves clear the water', 'Water enters the grooves and leaves to the sides and back. That is how the tyre touches the road.'] },
  wet3: { sq: ['Kanalet po mbushen', 'Me 3 mm goma largon më pak ujë. Shiko sa rritet frenimi nga 120 km/h.'], en: ['The grooves are filling up', 'With 3 mm the tyre clears less water. Look how the braking from 120 km/h grows.'] },
  aqua: { bad: true, sq: ['Goma noton mbi ujë', 'Uji nuk ka ku të shkojë dhe e ngre gomën. Timoni nuk përgjigjet: hiq këmbën nga gazi, mbaje timonin drejt dhe mos freno me forcë.'], en: ['The tyre floats on water', 'The water has nowhere to go and lifts the tyre. The steering stops answering: ease off the accelerator, keep the wheel straight and do not brake hard.'] },
  bald: { bad: true, sq: ['Goma ka mbaruar', '1,6 mm është kufiri minimal ligjor në Bashkimin Europian. Shtyp "Rrugë e thatë" për të hedhur ujë dhe shiko çfarë ndodh.'], en: ['The tyre is finished', '1.6 mm is the legal minimum in the European Union. Press "Dry road" to add water and see what happens.'] },
};

export const RIDE_PARTS = {
  shock: { sq: ['Amortizatori', 'Një piston në vaj që e ndal lëkundjen e sustës.', 'kërko vaj të rrjedhur mbi tub. Ndërrohen gjithmonë në çift, majtas dhe djathtas.'], en: ['Shock absorber', 'A piston in oil that stops the spring from bouncing.', 'look for oil leaking down the tube. They are always changed in pairs, left and right.'] },
  spring: { sq: ['Susta', 'Mban peshën e makinës dhe shtypet kur rrota bie në gropë.', 'shiko makinën nga larg në vend të sheshtë. Nëse një cep rri më poshtë, susta mund të jetë thyer.'], en: ['Spring', 'Carries the weight of the car and squeezes when the wheel hits a pothole.', 'look at the car from a distance on flat ground. If one corner sits lower, the spring may be broken.'] },
  mount: { sq: ['Koka e amortizatorit', 'Gomë dhe kushinetë që e lidhin amortizatorin me karrocerinë.', 'ktheje timonin në vend deri në fund. Kërcitja lart te rrota mund të vijë nga kjo pjesë.'], en: ['Top mount', 'Rubber and a bearing that join the shock absorber to the body.', 'turn the steering fully while standing still. A clunk high up near the wheel can come from this part.'] },
  arm: { sq: ['Krahu i poshtëm', 'E mban rrotën në vend dhe e lë të lëvizë lart e poshtë.', 'gomat e tij plasariten me kohë. Trokitja kur frenon ose nisesh është shenjë.'], en: ['Lower arm', 'Holds the wheel in place and lets it move up and down.', 'its rubber bushes crack over time. A knock when you brake or pull away is a sign.'] },
  joint: { sq: ['Sferiku', 'Nyja që e lidh krahun me rrotën dhe e lë të kthehet.', 'nëse ka lojë, duhet ndërruar menjëherë. Kur shkëputet, rrota nuk mbahet më në vend.'], en: ['Ball joint', 'The joint that connects the arm to the wheel and lets it turn.', 'if it has play, it must be changed at once. If it comes apart, the wheel is no longer held in place.'] },
  tie: { sq: ['Koka e timonit', 'E çon lëvizjen e timonit te rrota.', 'timoni nuk duhet të ketë lojë. Nëse makina "shkon vetë" majtas e djathtas, kërko kontroll.'], en: ['Tie rod end', 'Carries the movement of the steering to the wheel.', 'the steering must have no play. If the car wanders left and right, have it checked.'] },
  stab: { sq: ['Shufra stabilizuese', 'Lidh rrotën e majtë me të djathtën, që makina të anohet më pak në kthesa.', 'trokitjet e vogla në rrugë me gunga shpesh vijnë nga biellat e saj. Zakonisht është riparim i lirë.'], en: ['Anti-roll bar', 'Connects the left and right wheels, so the car leans less in bends.', 'small knocks on bumpy roads often come from its links. It is usually a cheap repair.'] },
  tyre: { sq: ['Goma', 'E vetmja pjesë që prek rrugën, sa një pëllëmbë dore për çdo rrotë.', 'shiko katër gomat, jo vetëm një: thellësinë, vitin dhe nëse kanë fryrje ose të çara anash.'], en: ['Tyre', 'The only part that touches the road, about a palm of a hand per wheel.', 'check all four tyres, not just one: depth, year, and any bulges or cracks on the side.'] },
  rim: { sq: ['Disku i rrotës', 'Mban gomën dhe lidhet me makinën me bulona.', 'goditjet në buzë tregojnë gropa të forta. Një disk i shtrembër e dridh timonin në shpejtësi.'], en: ['Wheel rim', 'Holds the tyre and is bolted to the car.', 'dents on the edge mean hard potholes. A bent rim shakes the steering at speed.'] },
};

/** Format e konsumit: sa është ngrënë çdo brez, 0–1. */
export const WEAR = [
  { ribs: [0.9, 0.35, 0.1, 0.35, 0.9], sq: ['Të dyja anët', 'Ka ecur gjatë me pak ajër.'], en: ['Both edges', 'Driven for long with too little air.'] },
  { ribs: [0.1, 0.4, 0.95, 0.4, 0.1], sq: ['Vetëm mesi', 'Ka ecur me shumë ajër.'], en: ['Only the middle', 'Driven with too much air.'] },
  { ribs: [0.95, 0.55, 0.2, 0.08, 0.05], sq: ['Vetëm njëra anë', 'Rrotat nuk janë të drejtuara mirë. Pyet edhe për përplasje.'], en: ['Only one side', 'The wheels are not aligned. Ask about accidents too.'] },
  { ribs: [0.5, 0.5, 0.5, 0.5, 0.5], wavy: true, sq: ['Me valë', 'Amortizatorët mund të jenë të konsumuar.'], en: ['In waves', 'The shock absorbers may be worn.'] },
];
export const RIDE_CHECK = [
  { sq: ['Shtyp çdo cep', 'Shtype fort cepin e makinës dhe lëshoje. Duhet të kthehet dhe të ndalet. Prova nuk i kap të gjitha, prandaj bëj edhe xhiron.'], en: ['Push every corner', 'Push the corner of the car down hard and let go. It should come back and stop. This test does not catch everything, so take the drive too.'] },
  { sq: ['Lexo vitin e gomës', 'Gjej DOT anash gomës. Katër shifrat e fundit janë java dhe viti: 2319 do të thotë java 23 e vitit 2019. Mbi 10 vjet, ndërroje edhe nëse duket e mirë.'], en: ['Read the year of the tyre', 'Find DOT on the side of the tyre. The last four digits are the week and year: 2319 means week 23 of 2019. Over 10 years, change it even if it looks good.'] },
  { sq: ['Dëgjo në rrugë të keqe', 'Ul xhamat, fik radion dhe ec ngadalë mbi gunga. Trokitjet duhen gjetur para se të paguash.'], en: ['Listen on a bad road', 'Open the windows, switch off the radio and drive slowly over bumps. Find the cause of any knock before you pay.'] },
  { sq: ['Lësho timonin për një çast', 'Vetëm në rrugë bosh, të drejtë dhe ngadalë, me duart afër tij. Nëse makina tërheq anash, kërko kontroll të drejtimit.'], en: ['Loosen your grip for a moment', 'Only on an empty, straight road, slowly, with your hands close to the wheel. If the car pulls to one side, have the alignment checked.'] },
];

export const RIDE_QUIZ = [
  { ok: 1, part: 'shock', shock: 'worn', bar: 2.3, mm: 8, wet: false, hit: true, sq: ['Pas një grope makina lëkundet shumë herë. Cila pjesë e ka fajin zakonisht?', ['Bateria', 'Amortizatori', 'Disku i frenit'], 'Susta vetëm kërcen. Amortizatori është ai që e ndal lëkundjen.'], en: ['After a pothole the car bounces many times. Which part is usually to blame?', ['The battery', 'The shock absorber', 'The brake disc'], 'The spring only bounces. The shock absorber is what stops it.'] },
  { ok: 0, part: 'tyre', shock: 'good', bar: 1.3, mm: 8, wet: false, hit: false, sq: ['Goma është ngrënë në të dyja anët, por mesi është i mirë. Pse?', ['Ka ecur me pak ajër', 'Ka ecur me shumë ajër', 'Goma është e re'], 'Me pak ajër mesi ngrihet dhe pesha bie te anët.'], en: ['The tyre is worn on both edges, but the middle is good. Why?', ['Driven with too little air', 'Driven with too much air', 'The tyre is new'], 'With too little air the middle lifts and the weight falls on the edges.'] },
  { ok: 2, part: 'tyre', shock: 'good', bar: 2.3, mm: 1.6, wet: true, hit: false, sq: ['Në shi të fortë goma fillon të notojë mbi ujë. Çfarë bën?', ['Frenoj sa më fort', 'I jap gaz që të dal shpejt', 'Heq këmbën nga gazi dhe e mbaj timonin drejt'], 'Kur makina ngadalësohet, goma e prek përsëri rrugën dhe timoni kthehet nën kontroll.'], en: ['In heavy rain the tyre starts to float on water. What do you do?', ['Brake as hard as I can', 'Accelerate to get out quickly', 'Ease off the accelerator and keep the wheel straight'], 'As the car slows, the tyre touches the road again and the steering comes back.'] },
  { ok: 1, part: 'tyre', shock: 'good', bar: 2.3, mm: 3, wet: false, hit: false, sq: ['Anash gomës shkruhet DOT dhe në fund 1516. Kur është prodhuar?', ['Më 15 qershor', 'Në javën 15 të vitit 2016', 'Në vitin 2015'], 'Dy shifrat e para janë java, dy të fundit janë viti. Kjo gomë është tashmë 10 vjeç ose më shumë.'], en: ['The side of the tyre says DOT and ends with 1516. When was it made?', ['On 15 June', 'In week 15 of 2016', 'In 2015'], 'The first two digits are the week, the last two the year. This tyre is already 10 years old or more.'] },
  { ok: 0, part: 'joint', shock: 'good', bar: 2.3, mm: 8, wet: false, hit: false, sq: ['Mekaniku thotë se sferiku ka lojë. Çfarë bën?', ['E ndërroj para se ta përdor makinën', 'Pres derisa të dëgjohet më fort', 'I shtoj ajër gomës'], 'Sferiku mban rrotën. Nëse shkëputet gjatë ecjes, humbet kontrollin e makinës.'], en: ['The mechanic says the ball joint has play. What do you do?', ['Change it before I use the car', 'Wait until it gets louder', 'Add air to the tyre'], 'The ball joint holds the wheel. If it comes apart while driving, you lose control of the car.'] },
];
