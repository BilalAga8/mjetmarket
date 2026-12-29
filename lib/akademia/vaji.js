// Kapitulli 3: Vaji dhe ftohja. Tekstet, shqip dhe anglisht.
export const T3 = {
  sq: {
    chap: 'Modeli 3D 3 nga 10', title: 'Vaji dhe ftohja', lead: 'Dy lëngje e mbajnë motorin gjallë. Shiko nga kalojnë, pastaj ul vajin ose ngri temperaturën.',
    both: 'Të dyja', oil: 'Vaji', water: 'Ftohja', level: 'Niveli i vajit', temp: 'Temperatura e motorit', lampOil: 'Vaji', lampTemp: 'Temperatura',
    checkT: 'Pesë minuta që të kursejnë një motor', nextN: 'Karburanti dhe turboja', show: 'Ma trego te motori',
    note: 'Model i thjeshtuar. Temperaturat dhe rruga e lëngjeve ndryshojnë pak nga makina në makinë.',
  },
  en: {
    chap: '3D model 3 of 10', title: 'Oil and cooling', lead: 'Two fluids keep the engine alive. See where they flow, then lower the oil or raise the temperature.',
    both: 'Both', oil: 'Oil', water: 'Cooling', level: 'Oil level', temp: 'Engine temperature', lampOil: 'Oil', lampTemp: 'Temperature',
    checkT: 'Five minutes that can save you an engine', nextN: 'Fuel and turbo', show: 'Show me on the engine',
    note: 'Simplified model. Temperatures and fluid routes vary a little from car to car.',
  },
};

/** Çfarë po ndodh tani, sipas nivelit të vajit (0-100) dhe temperaturës. @param {number} oil @param {number} temp */
export function fluidState(oil, temp) {
  if (oil < 15) return 'dry';
  if (temp >= 115) return 'hot';
  if (oil < 35) return 'low';
  if (temp >= 100) return 'fan';
  if (temp >= 88) return 'open';
  return 'cold';
}
export const STATES = {
  dry: { bad: true, sq: ['Pompa nuk ka vaj', 'Metali fërkohet me metal dhe motori mund të bllokohet shumë shpejt. Ndalo në vend të sigurt dhe fike motorin menjëherë.'], en: ['The pump has no oil', 'Metal rubs on metal and the engine can seize very quickly. Stop in a safe place and switch the engine off at once.'] },
  hot: { bad: true, sq: ['Motori po nxehet tej mase', 'Koka e motorit mund të deformohet. Ndalo në vend të sigurt, fike motorin dhe prit të ftohet. Mos e hap tapën: lëngu të djeg.'], en: ['The engine is overheating', 'The cylinder head can warp. Stop in a safe place, switch the engine off and let it cool. Do not open the cap: the fluid can burn you.'] },
  low: { bad: true, sq: ['Vaj i pakët', 'Pompa fillon të thithë ajër dhe presioni bie. Mos vazhdo rrugën para se të shtosh vaj dhe të gjesh pse mungon.'], en: ['Low oil', 'The pump starts to suck in air and the pressure drops. Do not drive on before you add oil and find out why it is low.'] },
  fan: { sq: ['Ventilatori ndizet', 'Në trafik ajri nuk mjafton. Ventilatori e fryn radiatorin që lëngu të ftohet.'], en: ['The fan switches on', 'In traffic there is not enough air. The fan blows through the radiator to cool the fluid.'] },
  open: { sq: ['Temperatura e punës', 'Termostati është hapur. Lëngu i nxehtë shkon te radiatori, ftohet dhe kthehet.'], en: ['Working temperature', 'The thermostat is open. Hot fluid goes to the radiator, cools down and comes back.'] },
  cold: { sq: ['Motor i ftohtë', 'Termostati është mbyllur. Lëngu sillet vetëm brenda motorit, që ai të nxehet më shpejt. Mos e shtyp fort gazin ende.'], en: ['Cold engine', 'The thermostat is closed. The fluid stays inside the engine so it warms up faster. Do not push the accelerator hard yet.'] },
};

export const FLUID_PARTS = {
  pan: { sq: ['Karteri (vaska e vajit)', 'Mban vajin në fund të motorit.', 'shiko poshtë makinës. Karteri i lagur ose i goditur duhet parë nga mekaniku.'], en: ['Oil pan', 'Holds the oil at the bottom of the engine.', 'look under the car. A wet or dented oil pan should be seen by a mechanic.'] },
  oilpump: { sq: ['Pompa e vajit', 'E shtyn vajin me presion te çdo pjesë që fërkohet.', 'drita e kuqe e vajit duhet të ndizet me çelës dhe të fiket sapo motori punon.'], en: ['Oil pump', 'Pushes oil under pressure to every rubbing part.', 'the red oil light should come on with the key and go out as soon as the engine runs.'] },
  filter: { sq: ['Filtri i vajit', 'Kap papastërtitë. Ndërrohet bashkë me vajin.', 'kërko faturat e ndërrimit të vajit. Pa to, llogarit një servis të plotë.'], en: ['Oil filter', 'Catches the dirt. It is changed together with the oil.', 'ask for the oil change receipts. Without them, count on a full service.'] },
  dipstick: { sq: ['Shkopi i vajit', 'Tregon sa vaj ka. Niveli duhet të jetë mes dy shenjave.', 'vaj si kafe me qumësht mund të tregojë lëng ftohës në vaj. Mos e blej pa mekanik.'], en: ['Dipstick', 'Shows how much oil there is. The level must be between the two marks.', 'oil that looks like milky coffee can mean coolant in the oil. Do not buy it without a mechanic.'] },
  waterpump: { sq: ['Pompa e ujit', 'E lëviz lëngun ftohës nëpër motor.', 'shpesh ndërrohet bashkë me rripin e shpërndarjes. Pyet nëse është bërë.'], en: ['Water pump', 'Moves the coolant through the engine.', 'it is often changed together with the timing belt. Ask if that was done.'] },
  thermostat: { sq: ['Termostati', 'Valvul që hapet vetë kur lëngu nxehet.', 'pas 10-15 minutash rrugë, treguesi duhet të qëndrojë i palëvizur te vendi i zakonshëm.'], en: ['Thermostat', 'A valve that opens by itself when the fluid gets hot.', 'after 10-15 minutes of driving, the gauge should sit still at its usual place.'] },
  radiator: { sq: ['Radiatori', 'Ajri kalon mes fletëve të holla dhe e ftoh lëngun.', 'kërko njolla të thata ngjyrë rozë, jeshile ose blu. Janë shenja rrjedhjeje.'], en: ['Radiator', 'Air passes between the thin fins and cools the fluid.', 'look for dry pink, green or blue stains. They are signs of a leak.'] },
  fan: { sq: ['Ventilatori', 'Fryn ajër kur makina ecën ngadalë ose rri në vend.', 'lëre motorin në vend derisa të ndizet ventilatori. Nëse nuk ndizet dhe temperatura ngrihet, fike.'], en: ['Fan', 'Blows air when the car is slow or standing still.', 'let the engine idle until the fan comes on. If it does not and the temperature climbs, switch off.'] },
  tank: { sq: ['Ena e lëngut ftohës', 'Tregon nivelin dhe i lë vend lëngut kur zgjerohet.', 'shikoje me motor të ftohtë: mes MIN dhe MAX, pa cipë vaji sipër.'], en: ['Coolant tank', 'Shows the level and gives the fluid room to expand.', 'check it with a cold engine: between MIN and MAX, with no oily film on top.'] },
};

export const FLUID_CHECK = [
  { sq: ['Shkopi i vajit', 'Makina në vend të sheshtë, motori i fikur prej disa minutash. Fshije shkopin, fute dhe nxirre përsëri.'], en: ['The dipstick', 'Car on level ground, engine off for a few minutes. Wipe the stick, put it in and pull it out again.'] },
  { sq: ['Tapa e vajit', 'Shiko nga brenda. Pastë e bardhë mund të vijë nga rrugët e shkurtra, por edhe nga guarnicioni i kokës.'], en: ['The oil cap', 'Look at the inside. White paste can come from short trips, but also from the head gasket.'] },
  { sq: ['Lëngu ftohës', 'Vetëm me motor të ftohtë. Duhet të ketë ngjyrë të pastër, jo të kafenjtë dhe jo me vaj.'], en: ['The coolant', 'Only with a cold engine. It should have a clean colour, not brown and not oily.'] },
  { sq: ['Prova 15 minuta', 'Ngite derisa të nxehet, pastaj lëre në vend. Shiko treguesin e temperaturës dhe poshtë makinës për pika.'], en: ['The 15 minute test', 'Drive until it is warm, then let it idle. Watch the temperature gauge and look for drops under the car.'] },
];

export const FLUID_QUIZ = [
  { ok: 1, part: 'oilpump', oil: 8, temp: 90, sq: ['Gjatë rrugës ndizet drita e kuqe e vajit. Çfarë bën?', ['Vazhdoj ngadalë deri te servisi', 'Ndaloj në vend të sigurt dhe e fik motorin', 'Pres të fiket vetë pas pak'], 'Drita tregon presion të ulët. Çdo minutë me motor ndezur mund ta shkatërrojë.'], en: ['The red oil light comes on while driving. What do you do?', ['Drive slowly to the garage', 'Stop in a safe place and switch the engine off', 'Wait for it to go out by itself'], 'The light means low pressure. Every minute with the engine running can destroy it.'] },
  { ok: 2, part: 'thermostat', oil: 100, temp: 60, sq: ['Pse termostati rri mbyllur kur motori është i ftohtë?', ['Që të kursehet vaji', 'Që ventilatori të pushojë', 'Që motori të nxehet më shpejt'], 'Lëngu sillet vetëm brenda motorit derisa ai arrin temperaturën e punës.'], en: ['Why does the thermostat stay closed when the engine is cold?', ['To save oil', 'To give the fan a rest', 'So the engine warms up faster'], 'The fluid stays inside the engine until it reaches working temperature.'] },
  { ok: 0, part: 'dipstick', oil: 100, temp: 90, sq: ['Vaji në shkop duket si kafe me qumësht. Çfarë dyshon?', ['Lëng ftohës është përzier me vajin', 'Vaji sapo është ndërruar', 'Vaji është i markës së mirë'], 'Shpesh fajtor është guarnicioni i kokës. Riparimi mund të jetë i shtrenjtë.'], en: ['The oil on the dipstick looks like milky coffee. What do you suspect?', ['Coolant has mixed with the oil', 'The oil has just been changed', 'The oil is a good brand'], 'The head gasket is often to blame. The repair can be expensive.'] },
  { ok: 1, part: 'fan', oil: 100, temp: 104, sq: ['Je në trafik dhe temperatura ngrihet. Cila pjesë duhet të ndizet?', ['Filtri i vajit', 'Ventilatori', 'Shkopi i vajit'], 'Pa ajër nga ecja, ventilatori e ftoh radiatorin.'], en: ['You are in traffic and the temperature climbs. Which part should switch on?', ['The oil filter', 'The fan', 'The dipstick'], 'With no air from driving, the fan cools the radiator.'] },
  { ok: 2, part: 'tank', oil: 100, temp: 118, sq: ['Kur e hap tapën e lëngut ftohës?', ['Menjëherë kur nxehet motori', 'Me motor ndezur, për të parë lëngun', 'Vetëm kur motori është i ftohtë'], 'Me motor të nxehtë lëngu është nën presion dhe del duke djegur.'], en: ['When do you open the coolant cap?', ['Right away when the engine overheats', 'With the engine running, to see the fluid', 'Only when the engine is cold'], 'In a hot engine the fluid is under pressure and sprays out, burning you.'] },
];
