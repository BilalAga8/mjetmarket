// Kapitulli 4: Karburanti dhe turboja. Tekstet, shqip dhe anglisht.
export const T4 = {
  sq: {
    chap: 'Modeli 3D 4 nga 10', title: 'Karburanti dhe turboja', lead: 'Nafta vjen nga poshtë, ajri nga turboja, dhe takohen brenda cilindrit. Shtyp gazin dhe shiko.',
    both: 'Të dyja', fuel: 'Nafta', air: 'Ajri', gas: 'Gazi', boost: 'Presioni i turbos', fault: 'Provo një defekt', none: 'Pa defekt', filter: 'Filtri i bllokuar', hose: 'Zorra e çarë',
    checkT: 'Si ta provosh një dizel me turbo', nextN: 'Bateria dhe ndezja', show: 'Ma trego te motori',
    note: 'Model i thjeshtuar i një dizeli modern me turbo. Presioni në ekran është shembull, jo i një motori të caktuar.',
  },
  en: {
    chap: '3D model 4 of 10', title: 'Fuel and turbo', lead: 'Diesel comes from below, air from the turbo, and they meet inside the cylinder. Press the accelerator and watch.',
    both: 'Both', fuel: 'Fuel', air: 'Air', gas: 'Accelerator', boost: 'Turbo pressure', fault: 'Try a fault', none: 'No fault', filter: 'Blocked filter', hose: 'Split hose',
    checkT: 'How to test a turbo diesel', nextN: 'Battery and ignition', show: 'Show me on the engine',
    note: 'Simplified model of a modern turbo diesel. The pressure on screen is an example, not that of a particular engine.',
  },
};

/** @param {number} gas 0-100 @param {string} fault */
export function fuelState(gas, fault) {
  if (fault === 'filter') return 'filter';
  if (fault === 'hose') return 'hose';
  return gas < 25 ? 'idle' : gas < 70 ? 'mid' : 'full';
}
/** Presion shembull, në bar. @param {number} gas @param {string} fault */
export const boostBar = (gas, fault) => ((gas / 100 * (fault === 'none' ? 1 : 0.45)) ** 1.4 * (fault === 'hose' ? 0.25 : 1) * 1.5).toFixed(1);

export const FUEL_STATES = {
  idle: { sq: ['Motori në vend', 'Pak naftë, pak ajër. Turboja rrotullohet ngadalë dhe nuk shtyn ende.'], en: ['Idling', 'Little fuel, little air. The turbo turns slowly and does not push yet.'] },
  mid: { sq: ['Turboja zgjohet', 'Gazrat e shkarkimit rrotullojnë turbinën. Ajo rrotullon kompresorin, që shtyn më shumë ajër në motor.'], en: ['The turbo wakes up', 'The exhaust gases spin the turbine. It spins the compressor, which pushes more air into the engine.'] },
  full: { sq: ['Fuqi e plotë', 'Më shumë ajër lejon më shumë naftë, pra më shumë forcë. Interkuleri e ftoh ajrin që të hyjë më i dendur.'], en: ['Full power', 'More air allows more fuel, so more force. The intercooler cools the air so that more of it fits in.'] },
  filter: { bad: true, sq: ['Filtri i naftës është bllokuar', 'Nafta mezi kalon. Makina humb forcë në të përpjetë, dridhet ose fiket. Zakonisht mjafton ndërrimi i filtrit.'], en: ['The fuel filter is blocked', 'Fuel can barely get through. The car loses power uphill, shakes or stalls. A new filter is usually enough.'] },
  hose: { bad: true, sq: ['Ajri po del jashtë', 'Dëgjohet fishkëllimë ose fryrje, forca bie dhe mund të dalë tym i zi. Shpesh faji është i zorrës, jo i turbos.'], en: ['Air is escaping', 'You hear hissing or blowing, power drops and black smoke may appear. Often the hose is to blame, not the turbo.'] },
};

export const FUEL_PARTS = {
  tank: { sq: ['Serbatori dhe pompa', 'Mban naftën. Pompa brenda e dërgon drejt motorit.', 'dëgjo kur kthen çelësin: një zhurmë e shkurtër nga mbrapa është normale.'], en: ['Tank and pump', 'Holds the fuel. The pump inside sends it to the engine.', 'listen when you turn the key: a short hum from the back is normal.'] },
  fuelfilter: { sq: ['Filtri i naftës', 'Ndal ujin dhe papastërtitë para se të dëmtojnë pompën dhe injektorët.', 'pyet kur është ndërruar. Është pjesë e lirë që mbron pjesë shumë të shtrenjta.'], en: ['Fuel filter', 'Stops water and dirt before they harm the pump and injectors.', 'ask when it was changed. It is a cheap part that protects very expensive ones.'] },
  hpump: { sq: ['Pompa e presionit të lartë', 'E shtyp naftën deri në mbi 1.000 bar.', 'nëse ndizet me vështirësi edhe e ngrohtë, kërko diagnostikim para se ta blesh.'], en: ['High-pressure pump', 'Presses the fuel to more than 1,000 bar.', 'if it starts badly even when warm, ask for a diagnostic check before you buy.'] },
  rail: { sq: ['Tubi i përbashkët (common rail)', 'Mban naftën gati, me presion, për të gjithë injektorët.', 'mos i prek kurrë tubat me motor ndezur. Një rrjedhje me këtë presion e shpon lëkurën.'], en: ['Common rail', 'Keeps the fuel ready, under pressure, for all injectors.', 'never touch the lines with the engine running. A leak at this pressure pierces the skin.'] },
  injector: { sq: ['Injektorët', 'Spërkatin naftën në cilindër disa herë gjatë një djegieje.', 'dridhja në vend, trokitja dhe tymi janë shenja. Ndërrimi i tyre kushton shumë, ndaj kërko testim.'], en: ['Injectors', 'Spray the fuel into the cylinder several times during one combustion.', 'a shaking idle, knocking and smoke are signs. Replacing them costs a lot, so ask for a test.'] },
  airfilter: { sq: ['Filtri i ajrit', 'Pastron ajrin para se të hyjë te turboja.', 'hape kapakun dhe shikoje. Filtri i zi tregon si është mbajtur makina.'], en: ['Air filter', 'Cleans the air before it enters the turbo.', 'open the lid and look. A black filter shows how the car has been kept.'] },
  turbo: { sq: ['Turboja', 'Përdor gazrat që dalin për të shtyrë më shumë ajër brenda.', 'fishkëllimë e fortë si sirenë dhe tym blu mund të tregojnë turbo të konsumuar.'], en: ['Turbo', 'Uses the outgoing gases to push more air in.', 'a loud siren-like whine and blue smoke can mean a worn turbo.'] },
  intercooler: { sq: ['Interkuleri', 'E ftoh ajrin e ngjeshur nga turboja.', 'pak vaj në zorrë mund të jetë normale, shumë vaj jo. Lëre mekanikun ta shohë.'], en: ['Intercooler', 'Cools the air squeezed by the turbo.', 'a little oil in the hoses can be normal, a lot is not. Let a mechanic look.'] },
  egr: { sq: ['Valvula EGR', 'Kthen pak gaz të djegur në motor që të ulet ndotja.', 'kur mbushet me blozë, makina dridhet dhe ndizet drita e motorit.'], en: ['EGR valve', 'Returns some burnt gas to the engine to cut pollution.', 'when it fills with soot, the car shakes and the engine light comes on.'] },
  dpf: { sq: ['Filtri i grimcave (DPF)', 'Kap blozën. Digjet vetë gjatë rrugëve më të gjata.', 'pyet nëse është ende aty. Kur hiqet, makina ndot dhe mund të mos kalojë kolaudimin.'], en: ['Particulate filter (DPF)', 'Catches the soot. It burns off by itself on longer drives.', 'ask if it is still there. Without it the car pollutes and may fail inspection.'] },
};

export const FUEL_CHECK = [
  { sq: ['Prova në të përpjetë', 'Në marshin e tretë shtyp gazin gradualisht. Forca duhet të vijë butë, pa hope dhe pa ndërprerje.'], en: ['The uphill test', 'In third gear press the accelerator gradually. Power should come smoothly, with no jerks or gaps.'] },
  { sq: ['Shiko në pasqyrë', 'Kur përshpejton, kërko tym. I zi, blu ose i bardhë që nuk largohet: duhet mekanik.'], en: ['Look in the mirror', 'Watch for smoke when you accelerate. Black, blue or white smoke that does not clear: you need a mechanic.'] },
  { sq: ['Dritat në kroskot', 'Drita e motorit duhet të ndizet me çelës dhe të fiket me motorin në punë. Nëse nuk ndizet fare, dikush mund ta ketë hequr.'], en: ['The dashboard lights', 'The engine light should come on with the key and go out once it runs. If it never lights, someone may have removed it.'] },
  { sq: ['Pas rrugës së shpejtë', 'Lëre motorin në vend për një minutë para se ta fikësh. Kështu turboja ftohet me vaj që qarkullon.'], en: ['After a fast drive', 'Let the engine idle for a minute before you switch off. That way the turbo cools with oil still flowing.'] },
];

export const FUEL_QUIZ = [
  { ok: 0, part: 'turbo', gas: 80, fault: 'none', sq: ['Çfarë e rrotullon turbon?', ['Gazrat që dalin nga motori', 'Një motor i vogël elektrik', 'Rripi i shpërndarjes'], 'Gazrat rrotullojnë turbinën, dhe ajo rrotullon kompresorin në anën tjetër.'], en: ['What spins the turbo?', ['The gases leaving the engine', 'A small electric motor', 'The timing belt'], 'The gases spin the turbine, which spins the compressor on the other side.'] },
  { ok: 2, part: 'tank', gas: 0, fault: 'none', sq: ['Ke hedhur gabimisht benzinë në një makinë me naftë. Çfarë bën?', ['E ndez dhe eci ngadalë', 'Shtoj naftë sipër dhe nisem', 'Nuk e ndez dhe thërras mekanikun'], 'Benzina dëmton pompën dhe injektorët. Pa e ndezur, zakonisht mjafton zbrazja e serbatorit.'], en: ['You put petrol in a diesel car by mistake. What do you do?', ['Start it and drive slowly', 'Add diesel on top and go', 'Do not start it and call a mechanic'], 'Petrol harms the pump and injectors. If it was not started, emptying the tank is usually enough.'] },
  { ok: 1, part: 'fuelfilter', gas: 75, fault: 'filter', sq: ['Makina humb forcë vetëm në të përpjetë. Çfarë kontrollohet së pari, se kushton pak?', ['Turboja', 'Filtri i naftës', 'Injektorët'], 'Me filtër të bllokuar, nafta nuk mjafton kur motori kërkon më shumë.'], en: ['The car loses power only uphill. What do you check first, because it is cheap?', ['The turbo', 'The fuel filter', 'The injectors'], 'With a blocked filter there is not enough fuel when the engine asks for more.'] },
  { ok: 1, part: 'intercooler', gas: 80, fault: 'hose', sq: ['Dëgjon fryrje kur shtyp gazin dhe forca bie. Çfarë mund të jetë?', ['Bateria e dobët', 'Një zorrë e çarë e turbos', 'Goma e shfryrë'], 'Ajri del para se të arrijë te motori. Zorra është më e lirë se turboja.'], en: ['You hear blowing when you accelerate and power drops. What could it be?', ['A weak battery', 'A split turbo hose', 'A flat tyre'], 'The air escapes before it reaches the engine. A hose is cheaper than a turbo.'] },
  { ok: 2, part: 'dpf', gas: 50, fault: 'none', sq: ['Do të përdorësh makinën vetëm për rrugë 5-minutëshe në qytet. Cila pjesë vuan më shumë te dizeli?', ['Serbatori', 'Filtri i ajrit', 'Filtri i grimcave (DPF)'], 'Ai ka nevojë për rrugë më të gjata që ta djegë blozën. Për qytet mendo edhe për benzinë.'], en: ['You will use the car only for 5-minute trips in town. Which diesel part suffers most?', ['The tank', 'The air filter', 'The particulate filter (DPF)'], 'It needs longer drives to burn off the soot. For town use, consider petrol too.'] },
];
