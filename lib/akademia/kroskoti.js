// Kapitulli 9: Kroskoti dhe diagnostikimi. Tekstet, shqip dhe anglisht.
/** @typedef {{ key: string, fault: string | null, trick: string, obd: boolean }} Dash */
export const T9 = {
  sq: {
    chap: 'Modeli 3D 9 nga 10', title: 'Kroskoti dhe diagnostikimi', lead: 'Kthe çelësin, prek një dritë dhe lidh lexuesin. Pastaj zbulo si fshihet një defekt.',
    keyL: 'Çelësi', off: 'Fikur', on: 'Kontakt', run: 'Motori punon', pick: 'Ndiz një dritë', trickL: 'Si sillet shitësi?', honest: 'I ndershëm', cleared: 'Fshiu kodet', hidden: 'Fshehu dritën',
    plug: 'Lidh lexuesin', unplug: 'Hiq lexuesin', allT: 'Çfarë do të thotë çdo dritë', allN: 'E kuqe: ndalo sapo të jetë e sigurt. E verdhë: kontrolloje shpejt. E gjelbër ose blu: vetëm informacion.',
    checkT: 'Kontrolloje para se të paguash', nextN: 'Kontrolli para blerjes', show: 'Ma trego te kroskoti',
    note: 'Model i thjeshtuar. Dritat dhe kodet ndryshojnë pak sipas markës, prandaj shiko edhe librin e makinës. Lexuesit e thjeshtë lexojnë zakonisht vetëm motorin. Për ABS dhe airbag duhet një pajisje më e plotë.',
  },
  en: {
    chap: '3D model 9 of 10', title: 'Dashboard and diagnostics', lead: 'Turn the key, tap a light and plug in the reader. Then find out how a fault gets hidden.',
    keyL: 'Key', off: 'Off', on: 'Ignition on', run: 'Engine running', pick: 'Switch on a light', trickL: 'How does the seller behave?', honest: 'Honest', cleared: 'Erased codes', hidden: 'Hid the light',
    plug: 'Plug in the reader', unplug: 'Unplug the reader', allT: 'What each light means', allN: 'Red: stop as soon as it is safe. Yellow: have it checked soon. Green or blue: information only.',
    checkT: 'Check it before you pay', nextN: 'Pre-purchase check', show: 'Show me on the dashboard',
    note: 'Simplified model. Lights and codes differ a little between brands, so check the owner’s manual too. Simple readers usually read only the engine. ABS and airbag need a more complete tool.',
  },
};

const RING = 'M12 6.2a5.8 5.8 0 1 0 .01 0M4.8 5.2a10 10 0 0 0 0 13.6M19.2 5.2a10 10 0 0 1 0 13.6';
/** Simbolet 24×24, të vizatuara me vija. `red`: ndalo, përndryshe e verdhë. `code`: çfarë sheh lexuesi. */
export const LIGHTS = {
  oil: { red: true, d: 'M2.5 9.5l4 1.2 2-1.7h5l1.5 2 5.5-2.8-5 8.3H7v-5.8M11 9V6.8M9 6.8h4M21.6 12.5c1 1.6 1 2.6 0 2.6s-1-1 0-2.6', code: 'P0524', sq: ['Presioni i vajit', 'Ndalo menjëherë dhe fike motorin. Pa presion vaji ai mund të shkatërrohet për pak minuta.', 'Presion vaji shumë i ulët'], en: ['Oil pressure', 'Stop at once and switch the engine off. Without oil pressure it can be ruined in minutes.', 'Oil pressure too low'] },
  temp: { red: true, d: 'M10 13.2V5a2 2 0 0 1 4 0v8.2a3.4 3.4 0 1 1-4 0M14 6.5h3.5M14 9.5h3.5M2.5 20.5c1.5-1.4 3-1.4 4.5 0M17 20.5c1.5-1.4 3-1.4 4.5 0', code: 'P0217', sq: ['Temperatura e motorit', 'Ndalo dhe fike motorin. Mos e hap kapakun e ujit sa është i nxehtë, të djeg.', 'Motori është mbinxehur'], en: ['Engine temperature', 'Stop and switch the engine off. Do not open the coolant cap while it is hot, it burns.', 'Engine overheated'] },
  battery: { red: true, d: 'M3 8h18v11H3zM5.5 8V5.5h3.5V8M15 8V5.5h3.5V8M6 13.5h4M14 13.5h4M16 11.5v4', code: 'P0562', sq: ['Karikimi i baterisë', 'Alternatori nuk po karikon. Fik ç’nuk të duhet dhe shko direkt te mekaniku, makina mund të fiket në rrugë.', 'Tension i ulët'], en: ['Battery charging', 'The alternator is not charging. Switch off what you do not need and go straight to a mechanic, the car may stall.', 'System voltage low'] },
  brake: { red: true, d: `${RING}M12 9v3.8M12 15v.3`, code: null, sq: ['Frenat', 'Shiko nëse freni i dorës është ulur. Nëse drita mbetet, mos e nis makinën: mund të mungojë lëngu.', ''], en: ['Brakes', 'Check that the handbrake is released. If the light stays on, do not drive the car: fluid may be missing.', ''] },
  airbag: { red: true, d: 'M8 3.6a1.7 1.7 0 1 0 .01 0M7 8.5l1 6.5h5.5l3 5.5M7.4 10.5l4.6 2M17 6.5a3.6 3.6 0 1 0 .01 0', code: 'B0001', sq: ['Airbagu', 'Airbagu mund të mos hapet në përplasje. Duhet kontrolluar menjëherë nga servisi.', 'Qarku i airbagut të shoferit'], en: ['Airbag', 'The airbag may not open in a crash. Have it checked by a workshop at once.', 'Driver airbag circuit'] },
  steer: { red: true, d: 'M10 4.8a7.2 7.2 0 1 0 .01 0M10 10a2 2 0 1 0 .01 0M3 11l5 .8M17 11l-5 .8M10 14v5M21.4 6v7M21.4 16v.4', code: null, sq: ['Timoni', 'Ndihma e timonit nuk punon mirë dhe ai mund të rëndohet papritur. Ndalo në vend të sigurt.', ''], en: ['Steering', 'The power steering is not working well and may suddenly get heavy. Stop in a safe place.', ''] },
  engine: { red: false, d: 'M5.5 9.5h2.8l2-2.2h5v2.2h2.2l1.6 2.6h2.4v5.4h-2.4L17.4 19H9.6l-2.8-2.8H5.5zM10.5 4.6h5M13 4.6v2.7M2.6 10v5.4M2.6 12.8h2.9', code: 'P0301', sq: ['Motori', 'Nëse rri e ndezur, shko shpejt te mekaniku. Nëse pulson, hiq gazin dhe ndalo: po dëmtohet katalizatori.', 'Cilindri 1 nuk ndez mirë'], en: ['Engine', 'If it stays on, see a mechanic soon. If it flashes, ease off and stop: the catalytic converter is being damaged.', 'Cylinder 1 misfire'] },
  abs: { red: false, text: 'ABS', d: RING, code: 'C0035', sq: ['ABS', 'Frenat punojnë, por rrotat mund të bllokohen. Nëse ndizet bashkë me dritën e frenave, mos vazhdo.', 'Sensori i rrotës së parë majtas'], en: ['ABS', 'The brakes work, but the wheels can lock. If it comes on together with the brake light, do not go on.', 'Left front wheel sensor'] },
  esp: { red: false, d: 'M7 9.5L8.6 5h6.8L17 9.5M5 9.5h14v5.5H5zM7.5 12.2h1.5M15 12.2h1.5M8.5 17.5c-2.4 1.4 1.2 2.4-1.2 4M16.5 17.5c-2.4 1.4 1.2 2.4-1.2 4', code: null, sq: ['ESP, kundër rrëshqitjes', 'Kur pulson, po të ndihmon: rruga rrëshqet, ul shpejtësinë. Kur rri ndezur, është fikur ose ka defekt.', ''], en: ['ESP, anti-skid', 'When it flashes it is helping you: the road is slippery, slow down. When it stays on, it is off or faulty.', ''] },
  tpms: { red: false, d: 'M6.5 4C2.8 9 3 14 6.5 18.5h11C21 14 21.2 9 17.5 4M12 6.5v6M12 15.2v.3M7 18.5V21M10.4 18.5V21M13.6 18.5V21M17 18.5V21', code: null, sq: ['Presioni i gomave', 'Një gomë ka pak ajër. Mati të katërta kur janë të ftohta dhe kërko për gozhdë ose çarje.', ''], en: ['Tyre pressure', 'A tyre is low on air. Measure all four when cold and look for a nail or a cut.', ''] },
  dpf: { red: false, d: 'M2 9h4l2.5-3h7L18 9h4M2 15h4l2.5 3h7l2.5-3h4M9 10.6v.2M12 10.6v.2M15 10.6v.2M10.5 13.6v.2M13.5 13.6v.2', code: 'P2463', sq: ['Filtri i naftës (DPF)', 'Filtri po mbushet me blozë. Shpesh pastrohet me një udhëtim pa ndalesa. Shiko librin e makinës.', 'Shumë blozë te filtri'], en: ['Diesel filter (DPF)', 'The filter is filling with soot. A longer drive without stops often cleans it. Check the owner’s manual.', 'Too much soot in the filter'] },
  glow: { red: false, d: 'M1.5 15h3.2c-.6-9 5-9.500 5-4.500s-3.700 4.500-3 .5 5.300-7 6.300-2-3.300 5.500-2.700 1.500 5.700-7 6.800-1.500c.5 2 .7 4 .7 6h4.700', code: 'P0380', sq: ['Kandeletat e naftës', 'Prit derisa të fiket, pastaj ndize motorin. Nëse pulson gjatë ecjes, ka defekt.', 'Qarku i kandeletave'], en: ['Glow plugs (diesel)', 'Wait until it goes out, then start the engine. If it flashes while driving, there is a fault.', 'Glow plug circuit'] },
};
/** @typedef {keyof typeof LIGHTS} Light */

/** A është ndezur kjo dritë? @param {string} k @param {Dash} s */
export function isLit(k, s) {
  if (s.key === 'off' || (s.trick === 'hidden' && k === 'airbag')) return false;
  if (s.key === 'on') return true;
  return s.fault === k && s.trick !== 'cleared';
}
/** Çfarë shkruhet te ekrani i lexuesit. @param {Dash} s @param {'sq' | 'en'} lang */
export function screenText(s, lang) {
  const sq = lang === 'sq';
  if (!s.obd) return ['', sq ? 'Nuk është lidhur' : 'Not connected', ''];
  if (s.key === 'off') return ['', sq ? 'Ndiz kontaktin' : 'Switch the ignition on', ''];
  if (s.trick === 'cleared') return [sq ? '0 kode' : '0 codes', sq ? 'Testet: vetëm 2 nga 8 gati' : 'Tests: only 2 of 8 ready', sq ? 'Kodet u fshinë së fundi' : 'Codes erased recently'];
  const l = s.fault ? LIGHTS[/** @type {Light} */ (s.fault)] : null;
  if (!l) return [sq ? '0 kode' : '0 codes', sq ? 'Testet: 8 nga 8 gati' : 'Tests: 8 of 8 ready', ''];
  if (!l.code) return ['?', sq ? 'Ky lexues nuk e sheh' : 'This reader cannot see it', sq ? 'Duhet pajisje më e plotë' : 'A fuller tool is needed'];
  return [l.code, l[lang][2], ''];
}

/** @param {Dash} s @returns {{ bad?: boolean, warn?: boolean, sq: string[], en: string[] }} */
export function dashState(s) {
  if (s.key === 'off') return { sq: ['Gjithçka e fikur', 'Kthe çelësin te "Kontakt" dhe mos e ndiz motorin ende. Ky është çasti më i rëndësishëm i kontrollit.'], en: ['Everything is off', 'Turn the key to "Ignition on" and do not start the engine yet. This is the most important moment of the check.'] };
  if (s.trick === 'hidden') return { bad: true, sq: ['Mungon një dritë', 'Me kontakt duhet të ndizet edhe airbagu. Këtu nuk ndizet: dikush mund ta ketë fshehur. Kërko shpjegim dhe kontroll në servis.'], en: ['A light is missing', 'With the ignition on, the airbag light must come on too. Here it does not: someone may have hidden it. Ask why and have a workshop check it.'] };
  if (s.key === 'on') return { sq: ['Prova e dritave', 'Dritat ndizen për të treguar që punojnë. Numëroji. Kur motori ndizet, duhet të fiken të gjitha.'], en: ['The light test', 'The lights come on to show that they work. Count them. When the engine starts, they should all go out.'] };
  if (s.trick === 'cleared') return { bad: true, sq: ['Kroskot i pastër, por...', s.obd ? 'Vetëm 2 nga 8 teste janë gati. Kodet u fshinë pak kohë më parë dhe drita mund të kthehet pas disa ditësh.' : 'Nuk ndizet asnjë dritë. Lidhe lexuesin para se ta besosh.'], en: ['A clean dashboard, but...', s.obd ? 'Only 2 of 8 tests are ready. The codes were erased recently and the light may come back in a few days.' : 'No light is on. Plug in the reader before you believe it.'] };
  if (!s.fault) return { sq: ['Kroskot i pastër', 'Motori punon dhe dritat janë fikur. Lidhe lexuesin për ta vërtetuar.'], en: ['A clean dashboard', 'The engine runs and the lights are off. Plug in the reader to confirm it.'] };
  const l = LIGHTS[/** @type {Light} */ (s.fault)];
  return { bad: l.red, warn: !l.red, sq: [l.sq[0], l.sq[1]], en: [l.en[0], l.en[1]] };
}

export const DASH_CHECK = [
  { sq: ['Kontakti para motorit', 'Ktheje çelësin vetë. Dritat e motorit, ABS dhe airbagut duhet të ndizen, pastaj të fiken pas pak.'], en: ['Ignition before the engine', 'Turn the key yourself. The engine, ABS and airbag lights must come on, then go out soon after.'] },
  { sq: ['Motori të jetë i ftohtë', 'Thuaj që më parë të mos e ndezin. Nëse është i ngrohtë kur vjen, pyet pse.'], en: ['The engine should be cold', 'Ask in advance not to have it started. If it is warm when you arrive, ask why.'] },
  { sq: ['Lexues i vetin', 'Një lexues i thjeshtë kushton pak dhe punon me telefon. Shiko kodet dhe sa teste janë gati.'], en: ['Your own reader', 'A simple reader costs little and works with your phone. Look at the codes and how many tests are ready.'] },
  { sq: ['Kilometrat duhen vërtetuar', 'Krahasoji me faturat e servisit, kolaudimet dhe konsumin e timonit, pedaleve dhe ndenjëses.'], en: ['Prove the mileage', 'Compare it with service bills, inspections and the wear of the steering wheel, pedals and seat.'] },
];

export const DASH_QUIZ = [
  { ok: 1, part: 'oil', key: 'run', trick: 'honest', obd: false, sq: ['Gjatë ecjes ndizet drita e kuqe e vajit. Çfarë bën?', ['Vazhdoj deri në shtëpi', 'Ndaloj menjëherë dhe fik motorin', 'E kontrolloj javën tjetër'], 'Pa presion vaji pjesët e motorit fërkohen metal me metal.'], en: ['The red oil light comes on while driving. What do you do?', ['Carry on home', 'Stop at once and switch the engine off', 'Check it next week'], 'Without oil pressure the engine parts rub metal on metal.'] },
  { ok: 2, part: 'airbag', key: 'on', trick: 'hidden', obd: false, sq: ['Kthen çelësin te kontakti dhe drita e airbagut nuk ndizet fare. Çfarë tregon?', ['Airbagu është në rregull', 'Bateria është e re', 'Drita mund të jetë fshehur ose prishur'], 'Drita duhet të ndizet për pak çaste. Nëse nuk ndizet, defekti mund të jetë fshehur.'], en: ['You switch the ignition on and the airbag light does not come on at all. What does it mean?', ['The airbag is fine', 'The battery is new', 'The light may be hidden or broken'], 'The light must come on for a moment. If it does not, a fault may be hidden.'] },
  { ok: 0, part: 'engine', key: 'run', trick: 'cleared', obd: true, sq: ['Lexuesi tregon 0 kode, por vetëm 2 nga 8 teste janë gati. Pse?', ['Kodet u fshinë pak kohë më parë', 'Makina është krejt e re', 'Lexuesi duhet karikuar'], 'Pas fshirjes makina i bën testet nga e para. Edhe një bateri e shkëputur jep të njëjtën pamje, prandaj kontrolloje përsëri pas një udhëtimi.'], en: ['The reader shows 0 codes, but only 2 of 8 tests are ready. Why?', ['The codes were erased recently', 'The car is brand new', 'The reader needs charging'], 'After erasing, the car runs its tests again from zero. A disconnected battery looks the same, so check again after a drive.'] },
  { ok: 1, part: 'engine', key: 'run', trick: 'honest', obd: true, sq: ['Drita e verdhë e motorit fillon të pulsojë. Çfarë bën?', ['I jap më shumë gaz', 'Heq gazin dhe ndaloj sapo të mundem', 'E mbuloj dritën'], 'Karburanti i padjegur e nxeh katalizatorin dhe mund ta shkatërrojë.'], en: ['The yellow engine light starts to flash. What do you do?', ['Accelerate more', 'Ease off and stop as soon as I can', 'Cover the light'], 'Unburnt fuel heats the catalytic converter and can ruin it.'] },
  { ok: 2, part: 'temp', key: 'run', trick: 'honest', obd: false, sq: ['Motori u mbinxeh dhe ndalove. Çfarë nuk duhet të bësh?', ['Të fikësh motorin', 'Të presësh të ftohet', 'Të hapësh menjëherë kapakun e ujit'], 'Uji është nën presion dhe del i valuar. Prit derisa motori të ftohet mirë.'], en: ['The engine overheated and you stopped. What must you not do?', ['Switch the engine off', 'Wait for it to cool', 'Open the coolant cap at once'], 'The water is under pressure and comes out boiling. Wait until the engine is properly cool.'] },
];
