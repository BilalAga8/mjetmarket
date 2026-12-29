// Kapitulli 5: Bateria dhe ndezja. Tekstet, shqip dhe anglisht.
export const T5 = {
  sq: {
    chap: 'Modeli 3D 5 nga 10', title: 'Bateria dhe ndezja', lead: 'Kthe çelësin dhe ndiq rrymën. Pastaj ul baterinë ose zgjidh një defekt dhe provo ta ndezësh.',
    start: 'Ndize', turnoff: 'Fike', charge: 'Ngarkesa e baterisë', fault: 'Provo një defekt', none: 'Pa defekt', alternator: 'Alternatori', glow: 'Kandeletat', starter: 'Motorino', volt: 'Tensioni',
    lampBat: 'Bateria', lampGlow: 'Parangrohja', checkT: 'Kur makina nuk ndizet, dëgjo dhe shiko', jumpT: 'Si ta ndezësh me kabllo', jumpN: 'Mos e bëj nëse bateria është e çarë, e fryrë ose e ngrirë. Mos pi duhan pranë saj. Shiko edhe manualin e makinës, sepse disa e kanë vendin e lidhjes tjetërkund.',
    nextN: 'Kambio dhe friksioni', show: 'Ma trego te motori',
    note: 'Model i thjeshtuar i një dizeli 12 volt. Shifrat janë shembuj. Te benzina nuk ka kandeleta, por kandela që bëjnë shkëndijën.',
  },
  en: {
    chap: '3D model 5 of 10', title: 'Battery and ignition', lead: 'Turn the key and follow the current. Then lower the battery or pick a fault and try to start it.',
    start: 'Start', turnoff: 'Switch off', charge: 'Battery charge', fault: 'Try a fault', none: 'No fault', alternator: 'Alternator', glow: 'Glow plugs', starter: 'Starter', volt: 'Voltage',
    lampBat: 'Battery', lampGlow: 'Preheating', checkT: 'When the car will not start, listen and look', jumpT: 'How to jump-start a car', jumpN: 'Do not do it if the battery is cracked, swollen or frozen. Do not smoke near it. Check the car manual too, because some cars have the connection point elsewhere.',
    nextN: 'Gearbox and clutch', show: 'Show me on the engine',
    note: 'Simplified model of a 12 volt diesel. The figures are examples. A petrol engine has no glow plugs but spark plugs, which make the spark.',
  },
};

/** @param {string} phase @param {number} charge @param {string} fault */
export function electricState(phase, charge, fault) {
  if (phase === 'off') return 'off';
  if (phase === 'died') return 'died';
  if (phase === 'nostart') return fault === 'starter' ? 'starter' : 'weak';
  if (phase === 'on') return 'on';
  if (phase === 'crank') return 'crank';
  return fault === 'alternator' ? 'noalt' : fault === 'glow' ? 'rough' : 'run';
}
/** Tension shembull. @param {string} phase @param {number} charge @param {string} fault */
export function volts(phase, charge, fault) {
  const rest = 11.6 + charge * 0.011;
  if (phase === 'crank' && fault !== 'starter') return (charge < 20 ? 7.6 : 8.6 + charge * 0.022).toFixed(1);
  if (phase === 'run') return (fault === 'alternator' ? rest - 0.3 : 14.2).toFixed(1);
  return rest.toFixed(1);
}

export const ELECTRIC_STATES = {
  off: { sq: ['Çelësi i fikur', 'Bateria pret. Një bateri e shëndetshme dhe e ngarkuar ka rreth 12,6 volt.'], en: ['Key off', 'The battery is waiting. A healthy, charged battery has about 12.6 volts.'] },
  on: { sq: ['Kontakti', 'Kandeletat nxehen dhe dritat ndizen. Te dizeli prit derisa të fiket drita e spirales.'], en: ['Ignition on', 'The glow plugs heat up and the lights come on. In a diesel, wait until the coil light goes out.'] },
  crank: { sq: ['Motorino rrotullon motorin', 'Tani bateria punon më shumë se kurrë, ndaj tensioni bie dhe dritat zbehen pak.'], en: ['The starter turns the engine', 'Now the battery works harder than ever, so the voltage drops and the lights dim a little.'] },
  run: { sq: ['Motori ndizet', 'Alternatori prodhon rrymë dhe e mbush baterinë. Tensioni ngjitet mbi 13,5 volt.'], en: ['The engine runs', 'The alternator makes current and refills the battery. The voltage rises above 13.5 volts.'] },
  weak: { bad: true, sq: ['Bateria nuk mjafton', 'Dëgjohet "tak-tak-tak" dhe dritat zbehen. Zakonisht bateria është bosh ose e vjetër, ose polet janë të ndryshkura.'], en: ['The battery is not enough', 'You hear rapid clicking and the lights fade. Usually the battery is flat or old, or the terminals are corroded.'] },
  starter: { bad: true, sq: ['Motorino nuk rrotullohet', 'Dëgjohet një "tak" i vetëm, por dritat mbeten të forta. Bateria është mirë, faji është te motorino ose teli i saj.'], en: ['The starter does not turn', 'You hear a single click, but the lights stay bright. The battery is fine: the starter or its cable is to blame.'] },
  rough: { bad: true, sq: ['Ndizet me vështirësi', 'Pa kandeleta, ajri në cilindër është i ftohtë. Motori rrotullohet gjatë, dridhet dhe mund të nxjerrë tym të bardhë.'], en: ['It starts with difficulty', 'Without glow plugs the air in the cylinder is cold. The engine cranks for long, shakes and may give white smoke.'] },
  noalt: { bad: true, sq: ['Alternatori nuk mbush', 'Motori punon, por po e ha baterinë. Drita e baterisë ndizet. Fik çfarë nuk duhet dhe shko te servisi më i afërt.'], en: ['The alternator is not charging', 'The engine runs, but it is eating the battery. The battery light comes on. Switch off what you do not need and go to the nearest garage.'] },
  died: { bad: true, sq: ['Motori u fik', 'Bateria mbaroi. Me kabllo mund të ndizet, por do të fiket përsëri derisa të rregullohet alternatori.'], en: ['The engine died', 'The battery is empty. It may start with cables, but it will die again until the alternator is fixed.'] },
};

export const ELECTRIC_PARTS = {
  battery: { sq: ['Bateria', 'Ruan rrymën për ndezjen.', 'shiko datën mbi të. Pas 4-5 vitesh shpesh duhet ndërruar.'], en: ['Battery', 'Stores the current for starting.', 'look at the date on it. After 4-5 years it often needs replacing.'] },
  key: { sq: ['Çelësi', 'Ka tri pozicione: fikur, kontakt dhe ndezje. Te butoni start janë njësoj, por i bën kompjuteri.', 'kërko të dy çelësat. Një çelës i dytë i ri kushton, dhe mungesa e tij duhet shpjeguar.'], en: ['Key', 'Has three positions: off, ignition and start. With a start button they are the same, but the computer does them.', 'ask for both keys. A new second key costs money, and a missing one needs explaining.'] },
  starter: { sq: ['Motorino e ndezjes', 'Një motor elektrik i fortë që rrotullon volantin derisa motori të ndizet vetë.', 'zhurmë metali kur ndizet tregon dhëmbë të konsumuar te motorino ose volanti.'], en: ['Starter motor', 'A strong electric motor that turns the flywheel until the engine runs by itself.', 'a metal grinding noise at start means worn teeth on the starter or the flywheel.'] },
  alternator: { sq: ['Alternatori', 'Prodhon rrymë kur motori punon dhe e mbush baterinë.', 'me motor ndezur, ndiz dritat dhe ajrin. Nëse dritat zbehen shumë, mate tensionin.'], en: ['Alternator', 'Makes current while the engine runs and refills the battery.', 'with the engine running, switch on the lights and the fan. If the lights dim a lot, measure the voltage.'] },
  auxbelt: { sq: ['Rripi i alternatorit', 'E lidh motorin me alternatorin. Nuk është rripi i shpërndarjes.', 'cicërima kur ndizet motori i ftohtë vjen shpesh nga rripi i lirshëm ose i çarë.'], en: ['Alternator belt', 'Connects the engine to the alternator. It is not the timing belt.', 'a squeal when the cold engine starts often comes from a loose or cracked belt.'] },
  glow: { sq: ['Kandeletat', 'Nxehin ajrin te dizeli para ndezjes. Te benzina ka kandela, që bëjnë shkëndijën.', 'ndize të ftohtë, mundësisht në mëngjes. Dridhja në sekondat e para mund të vijë prej tyre.'], en: ['Glow plugs', 'Heat the air in a diesel before starting. A petrol engine has spark plugs, which make the spark.', 'start it cold, ideally in the morning. Shaking in the first seconds can come from them.'] },
  fuse: { sq: ['Siguresat', 'Digjen të parat që të mbrojnë telat nga zjarri.', 'siguresa duhet zëvendësuar me të njëjtin numër. Një më e madhe ose një tel mund të shkaktojë zjarr.'], en: ['Fuses', 'Burn first, to protect the wires from fire.', 'a fuse must be replaced with the same rating. A bigger one, or a wire, can start a fire.'] },
  lamp: { sq: ['Dritat', 'Tregojnë gjendjen e baterisë pa asnjë vegël.', 'provoji të gjitha: të shkurtra, të gjata, stop, sinjale dhe mbrapa.'], en: ['Lights', 'Show the state of the battery without any tool.', 'try them all: low, high, brake, indicators and reverse.'] },
};

export const ELECTRIC_CHECK = [
  { sq: ['"Tak-tak-tak" dhe drita të zbehta', 'Bateri bosh ose pole të ndryshkura. Fillo këtu, është më e lira.'], en: ['Rapid clicking and dim lights', 'Flat battery or corroded terminals. Start here, it is the cheapest.'] },
  { sq: ['Një "tak" dhe drita të forta', 'Bateria është mirë. Shiko motorinon dhe telin e saj.'], en: ['One click and bright lights', 'The battery is fine. Look at the starter and its cable.'] },
  { sq: ['Rrotullohet mirë, por nuk ndizet', 'Rryma është në rregull. Mungon karburanti, ose te dizeli i ftohtë kandeletat.'], en: ['Turns well but does not start', 'The current is fine. Fuel is missing, or in a cold diesel the glow plugs.'] },
  { sq: ['Ndizet me kabllo, por fiket përsëri', 'Alternatori ose rripi i tij nuk po e mbush baterinë.'], en: ['Starts with cables but dies again', 'The alternator or its belt is not refilling the battery.'] },
];
export const JUMP = {
  sq: ['Fiki të dyja makinat. Nuk duhet të prekin njëra-tjetrën.', 'Kablloja e kuqe: te plusi (+) i baterisë bosh.', 'Ana tjetër e kuqe: te plusi (+) i baterisë së mirë.', 'Kablloja e zezë: te minusi (−) i baterisë së mirë.', 'Ana tjetër e zezë: te një metal i pastër i motorit që nuk ndizet, larg baterisë.', 'Ndiz makinën e mirë, prit pak minuta, pastaj provo tjetrën.', 'Hiqi kabllot në rendin e kundërt, pa lënë kapëset të preken.'],
  en: ['Switch both cars off. They must not touch each other.', 'Red cable: to the plus (+) of the flat battery.', 'Other red end: to the plus (+) of the good battery.', 'Black cable: to the minus (−) of the good battery.', 'Other black end: to clean metal on the engine that will not start, away from the battery.', 'Start the good car, wait a few minutes, then try the other.', 'Remove the cables in the reverse order, without letting the clamps touch.'],
};

export const ELECTRIC_QUIZ = [
  { ok: 1, part: 'battery', charge: 10, fault: 'none', sq: ['Kthen çelësin, dëgjohet "tak-tak-tak" dhe dritat zbehen. Çfarë kontrollon së pari?', ['Turbon', 'Baterinë dhe polet e saj', 'Filtrin e ajrit'], 'Rryma nuk mjafton për motorinon. Bateria është shkaku më i shpeshtë.'], en: ['You turn the key, hear rapid clicking and the lights fade. What do you check first?', ['The turbo', 'The battery and its terminals', 'The air filter'], 'There is not enough current for the starter. The battery is the most common cause.'] },
  { ok: 2, part: 'alternator', charge: 60, fault: 'alternator', sq: ['Drita e baterisë ndizet gjatë rrugës. Çfarë do të thotë?', ['Bateria është plot', 'Duhet ndërruar llamba', 'Bateria nuk po mbushet'], 'Alternatori ose rripi i tij nuk punon. Makina ecën derisa të mbarojë bateria.'], en: ['The battery light comes on while driving. What does it mean?', ['The battery is full', 'The bulb needs changing', 'The battery is not being charged'], 'The alternator or its belt is not working. The car runs until the battery is empty.'] },
  { ok: 0, part: 'glow', charge: 100, fault: 'glow', sq: ['Dizeli ndizet me vështirësi vetëm në mëngjes, kur është ftohtë. Çfarë dyshon?', ['Kandeletat', 'Dritat', 'Ndenjësen'], 'Ato e nxehin ajrin para ndezjes. Kur motori është i ngrohtë, mungesa e tyre nuk ndihet.'], en: ['A diesel starts badly only on cold mornings. What do you suspect?', ['The glow plugs', 'The lights', 'The seat'], 'They heat the air before starting. When the engine is warm, you do not notice they are missing.'] },
  { ok: 2, part: 'fuse', charge: 100, fault: 'none', sq: ['Digjet një siguresë 10A. Me çfarë e zëvendëson?', ['Me një 30A, që të mos digjet më', 'Me një copë tel', 'Me një tjetër 10A'], 'Siguresa mbron telat. Nëse digjet përsëri, ka një defekt që duhet gjetur.'], en: ['A 10A fuse burns out. What do you replace it with?', ['A 30A one, so it does not burn again', 'A piece of wire', 'Another 10A one'], 'The fuse protects the wires. If it burns again, there is a fault to be found.'] },
  { ok: 1, part: 'battery', charge: 15, fault: 'none', sq: ['Ku lidhet fundi i fundit i kabllos së zezë?', ['Te plusi i baterisë bosh', 'Te një metal i motorit, larg baterisë', 'Te plusi i baterisë së mirë'], 'Lidhja e fundit mund të bëjë shkëndijë. Larg baterisë është më e sigurt.'], en: ['Where does the last end of the black cable go?', ['To the plus of the flat battery', 'To metal on the engine, away from the battery', 'To the plus of the good battery'], 'The last connection can spark. It is safer away from the battery.'] },
];
