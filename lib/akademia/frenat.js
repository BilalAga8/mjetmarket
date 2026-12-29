// Kapitulli 7: Frenat. Tekstet, shqip dhe anglisht.
export const T7 = {
  sq: {
    chap: 'Modeli 3D 7 nga 10', title: 'Frenat', lead: 'Zgjidh shpejtësinë dhe freno. Pastaj provo të njëjtën gjë me jastëkë të konsumuar ose në shi.',
    speed: 'Shpejtësia', brake: 'Freno!', again: 'Nisu përsëri', dry: 'Rrugë e thatë', wet: 'Rrugë e lagur', cond: 'Gjendja e frenave', none: 'Të mira', worn: 'Të konsumuara', fluid: 'Lëng i vjetër',
    disc: 'Disku', react: 'reagim', stop: 'frenim', best: 'Frena të mira, rrugë e thatë', mine: 'Prova jote', total: 'Metra deri në ndalim',
    checkT: 'Provoji para se të paguash', failT: 'Nëse pedali bie deri në fund', failN: 'Frenat janë jetë. Nëse ke dyshimin më të vogël, mos e nis makinën para se t’i shohë një mekanik.',
    nextN: 'Amortizatorët dhe gomat', show: 'Ma trego te frenat',
    note: 'Model i thjeshtuar. Metrat janë shembuj me 1 sekondë reagim. Në të vërtetë varen nga gomat, rruga, pesha dhe shoferi.',
  },
  en: {
    chap: '3D model 7 of 10', title: 'Brakes', lead: 'Pick a speed and brake. Then try the same with worn pads or in the rain.',
    speed: 'Speed', brake: 'Brake!', again: 'Drive again', dry: 'Dry road', wet: 'Wet road', cond: 'State of the brakes', none: 'Good', worn: 'Worn', fluid: 'Old fluid',
    disc: 'Disc', react: 'reaction', stop: 'braking', best: 'Good brakes, dry road', mine: 'Your test', total: 'Metres until you stop',
    checkT: 'Test them before you pay', failT: 'If the pedal drops to the floor', failN: 'Brakes are life. If you have the slightest doubt, do not drive the car before a mechanic has seen it.',
    nextN: 'Suspension and tyres', show: 'Show me on the brakes',
    note: 'Simplified model. The metres are examples with 1 second of reaction. In reality they depend on tyres, road, weight and driver.',
  },
};

/** @param {{ phase: string, fault: 'none' | 'worn' | 'fluid', wet: boolean, temp: number }} s */
export function brakeState(s) {
  if (s.temp >= 430 || (s.fault === 'fluid' && s.temp >= 260)) return 'fade';
  if (s.phase === 'drive') return s.fault === 'none' ? 'drive' : s.fault === 'worn' ? 'wornIdle' : 'fluidIdle';
  if (s.fault !== 'none') return s.fault;
  if (s.phase === 'brake') return s.wet ? 'abs' : 'brake';
  return s.wet ? 'wetStop' : 'stop';
}
export const BRAKE_STATES = {
  drive: { sq: ['Makina ecën', 'Jastëkët janë shumë pak larg diskut. Shtyp "Freno!" dhe shiko lëngun, pistonin dhe diskun.'], en: ['Driving', 'The pads sit just off the disc. Press "Brake!" and watch the fluid, the piston and the disc.'] },
  brake: { sq: ['Lëngu shtyn pistonin', 'Servo e shton forcën e këmbës. Jastëkët shtrëngojnë diskun dhe lëvizja kthehet në nxehtësi.'], en: ['The fluid pushes the piston', 'The booster adds to your foot. The pads squeeze the disc and motion turns into heat.'] },
  abs: { sq: ['ABS po punon', 'Rrota do të bllokohej, ndaj ABS e lëshon dhe e shtrëngon shumë herë në sekondë. Pedali dridhet: është normale, mos e lësho.'], en: ['ABS is working', 'The wheel was about to lock, so ABS releases and squeezes it many times a second. The pedal pulses: that is normal, do not let go.'] },
  stop: { sq: ['U ndal', 'Kur shpejtësia dyfishohet, metrat e frenimit bëhen rreth katër herë më shumë. Provoje me 50 dhe me 130.'], en: ['Stopped', 'When the speed doubles, the braking distance becomes about four times longer. Try 50 and then 130.'] },
  wetStop: { sq: ['U ndal, por më larg', 'Në rrugë të lagur goma kap më pak. ABS të lë ta drejtosh makinën, por nuk e shkurton gjithmonë rrugën.'], en: ['Stopped, but further on', 'On a wet road the tyre grips less. ABS lets you keep steering, but it does not always shorten the distance.'] },
  wornIdle: { bad: true, sq: ['Jastëkët kanë mbaruar', 'Mbetet pothuajse vetëm metali. Shiko edhe nivelin e lëngut: ka rënë, sepse pistoni ka dalë më shumë.'], en: ['The pads are finished', 'Almost only metal is left. Look at the fluid level too: it dropped, because the piston has moved further out.'] },
  worn: { bad: true, sq: ['Metal mbi metal', 'Dëgjohet kërcitje, dalin shkëndija dhe disku gërvishtet. Makina ndalon shumë më larg.'], en: ['Metal on metal', 'You hear grinding, sparks fly and the disc gets scored. The car stops much further on.'] },
  fluidIdle: { bad: true, sq: ['Lëng me ujë dhe flluska', 'Lëngu i frenave thith ujë me kalimin e kohës. Kur nxehet, uji bëhet avull.'], en: ['Fluid with water and bubbles', 'Brake fluid soaks up water over time. When it heats up, the water turns to steam.'] },
  fluid: { bad: true, sq: ['Pedali është i butë', 'Këmba shtyp flluska në vend të lëngut. Pedali bie më poshtë dhe forca nuk arrin te jastëkët.'], en: ['The pedal is soft', 'Your foot squeezes bubbles instead of fluid. The pedal sinks and the force does not reach the pads.'] },
  fade: { bad: true, sq: ['Frenat janë mbinxehur', 'Kapin më pak. Në zbritje të gjata përdor marsh të ulët dhe freno me ndërprerje, jo pa pushim. Ndalo dhe lëri të ftohen.'], en: ['The brakes are overheated', 'They grip less. On long descents use a low gear and brake in stages, not without a break. Stop and let them cool.'] },
};

export const BRAKE_PARTS = {
  pedal: { sq: ['Pedali i frenit', 'E kthen shtypjen e këmbës në presion.', 'me motor ndezur mbaje shtypur 30 sekonda. Duhet të rrijë i fortë, jo të zbresë ngadalë.'], en: ['Brake pedal', 'Turns the push of your foot into pressure.', 'with the engine running hold it down for 30 seconds. It must stay firm, not sink slowly.'] },
  booster: { sq: ['Servo', 'E shumëfishon forcën e këmbës kur motori punon.', 'shtyp pedalin me motor të fikur, pastaj ndize. Pedali duhet të ulet pak. Nëse jo, servo ka problem.'], en: ['Brake booster', 'Multiplies the force of your foot while the engine runs.', 'press the pedal with the engine off, then start it. The pedal should drop a little. If not, the booster has a problem.'] },
  master: { sq: ['Pompa qendrore dhe lëngu', 'E dërgon presionin te të katër rrotat. Ka dy qarqe, që njëri të punojë nëse tjetri prishet.', 'lëngu ndërrohet zakonisht çdo 2 vjet. Nëse niveli ka rënë, mos e mbush vetëm: kërko shkakun.'], en: ['Master cylinder and fluid', 'Sends the pressure to all four wheels. It has two circuits, so one still works if the other fails.', 'the fluid is usually changed every 2 years. If the level has dropped, do not just top it up: find the cause.'] },
  abs: { sq: ['Njësia ABS', 'Nuk lë rrotat të bllokohen, që ti të mund të kthesh timonin.', 'drita ABS duhet të ndizet me çelës dhe të fiket pas pak. Nëse rri ndezur, ABS nuk punon.'], en: ['ABS unit', 'Stops the wheels from locking, so that you can still steer.', 'the ABS light should come on with the key and go out soon after. If it stays on, ABS is not working.'] },
  line: { sq: ['Tubat e frenave', 'E çojnë lëngun te rrotat.', 'kërko ndryshk te tubat e metalit, plasaritje te gomat dhe lagështi pranë rrotave. Çdo rrjedhje është e rrezikshme.'], en: ['Brake lines', 'Carry the fluid to the wheels.', 'look for rust on metal pipes, cracks in the rubber hoses and dampness near the wheels. Any leak is dangerous.'] },
  caliper: { sq: ['Pinca', 'Pistoni brenda saj i shtyn jastëkët mbi disk.', 'pas një xhiroje, një rrotë shumë më e nxehtë se të tjerat tregon pincë të bllokuar. Mos e prek diskun, të djeg.'], en: ['Caliper', 'The piston inside pushes the pads onto the disc.', 'after a drive, one wheel much hotter than the others means a stuck caliper. Do not touch the disc, it burns.'] },
  pads: { sq: ['Jastëkët e frenave', 'Pjesa që fërkohet dhe konsumohet. Ndërrohen të dyja anët e boshtit bashkë.', 'shiko mes vrimave të rrotës. Nën 3 mm material duhen ndërruar.'], en: ['Brake pads', 'The part that rubs and wears out. Both sides of the axle are changed together.', 'look through the wheel. Below 3 mm of material they need changing.'] },
  disc: { sq: ['Disku', 'Rrotullohet me rrotën dhe e largon nxehtësinë.', 'buza e ngritur në skaj ose kanalet e thella tregojnë konsum. Timoni që dridhet kur frenon tregon disk jo të rrafshët.'], en: ['Disc', 'Turns with the wheel and carries the heat away.', 'a raised lip at the edge or deep grooves mean wear. A steering wheel that shakes when braking means an uneven disc.'] },
  handbrake: { sq: ['Freni i dorës', 'Mban makinën në vend, zakonisht vetëm me rrotat e pasme.', 'provoje në një të përpjetë. Makina duhet të mbahet pa e tërhequr levën deri në fund.'], en: ['Handbrake', 'Holds the car still, usually with the rear wheels only.', 'try it on a slope. The car should hold without pulling the lever all the way up.'] },
  tyre: { sq: ['Goma', 'Frenat ndalin rrotën, goma ndal makinën.', 'frenat e reja nuk ndihmojnë me goma të lëmuara. Shiko thellësinë dhe vitin e tyre.'], en: ['Tyre', 'The brakes stop the wheel, the tyre stops the car.', 'new brakes do not help with bald tyres. Check their depth and year.'] },
};

export const BRAKE_CHECK = [
  { sq: ['Pedali në vend', 'Para se të nisesh, shtype fort. Nëse është i butë, bie poshtë ose drita e frenave rri ndezur, mos e nis makinën.'], en: ['The pedal, standing still', 'Before you set off, press it hard. If it is soft, sinks or the brake light stays on, do not drive the car.'] },
  { sq: ['Prova e parë e ngadaltë', 'Në vend bosh, freno nga 20 km/h. Pastaj nga 50. Makina duhet të ndalojë drejt, pa tërhequr anash.'], en: ['A slow first test', 'In an empty place, brake from 20 km/h. Then from 50. The car must stop straight, without pulling to one side.'] },
  { sq: ['Dëgjo dhe ndje', 'Cicërima mund të jetë paralajmërim për jastëkët. Kërcitja e metalit do të thotë që kanë mbaruar.'], en: ['Listen and feel', 'A squeal can be a warning about the pads. Metal grinding means they are finished.'] },
  { sq: ['Llogarite në çmim', 'Disqe dhe jastëkë për të dy boshtet, plus lëngu. Kërko çmimin te mekaniku para se të bësh ofertën.'], en: ['Count it in the price', 'Discs and pads for both axles, plus fluid. Ask a mechanic for the price before you make your offer.'] },
];
export const BRAKE_FAIL = {
  sq: ['Shtype dhe lëshoje pedalin shpejt e fort disa herë. Mund të kthejë pak presion.', 'Hiq këmbën nga gazi dhe ul marshet një nga një, që motori ta ngadalësojë makinën.', 'Tërhiqe frenin e dorës pak nga pak, duke mbajtur butonin e levës shtypur. Mos e tërhiq përnjëherë, makina rrëshqet. Nëse është elektrik, mbaje çelësin të tërhequr.', 'Ndiz katër sinjalet, bjeri borisë dhe drejtohu nga një vend bosh ose një e përpjetë.', 'Mos e fik motorin gjatë ecjes: timoni rëndohet dhe servo humbet.', 'Kur të ndalosh, mos u nis përsëri. Thirr karrotrec.'],
  en: ['Press and release the pedal fast and hard several times. It may bring back some pressure.', 'Take your foot off the accelerator and change down one gear at a time, so the engine slows the car.', 'Pull the handbrake little by little, keeping the lever button pressed. Do not pull it at once, the car will slide. If it is electric, keep the switch pulled.', 'Turn on the hazard lights, use the horn and head for an empty place or an uphill road.', 'Do not switch the engine off while moving: the steering gets heavy and the booster is lost.', 'Once you stop, do not set off again. Call a tow truck.'],
};

export const BRAKE_QUIZ = [
  { ok: 2, part: 'disc', kmh: 90, fault: 'none', wet: false, sq: ['Ecën me 100 km/h në vend të 50. Sa më shumë metra frenimi të duhen?', ['Aq sa më parë', 'Rreth dy herë më shumë', 'Rreth katër herë më shumë'], 'Metrat rriten me katrorin e shpejtësisë. Prandaj pak km/h më pak bëjnë shumë ndryshim.'], en: ['You drive at 100 km/h instead of 50. How much more braking distance do you need?', ['The same as before', 'About twice as much', 'About four times as much'], 'The distance grows with the square of the speed. That is why a few km/h less make a big difference.'] },
  { ok: 0, part: 'abs', kmh: 90, fault: 'none', wet: true, sq: ['Frenon fort dhe pedali dridhet nën këmbë. Çfarë bën?', ['E mbaj shtypur fort, ABS po punon', 'E lëshoj menjëherë pedalin', 'Tërheq frenin e dorës'], 'Dridhja vjen nga ABS. Mbaje shtypur dhe drejto makinën me timon.'], en: ['You brake hard and the pedal shakes under your foot. What do you do?', ['Keep it pressed hard, ABS is working', 'Let go of the pedal at once', 'Pull the handbrake'], 'The pulsing comes from ABS. Keep pressing and steer the car.'] },
  { ok: 1, part: 'master', kmh: 90, fault: 'worn', wet: false, sq: ['Lëngu i frenave ka rënë nën MIN. Çfarë mund të tregojë?', ['Që motori ka nevojë për vaj', 'Jastëkë të konsumuar ose rrjedhje', 'Që është koha të lash makinën'], 'Kur jastëkët hollohen, lëngu zbret te pinca. Por mund të jetë edhe rrjedhje, ndaj duhet parë menjëherë.'], en: ['The brake fluid has dropped below MIN. What can it mean?', ['The engine needs oil', 'Worn pads or a leak', 'It is time to wash the car'], 'As the pads get thinner, fluid moves down to the caliper. But it can also be a leak, so have it checked at once.'] },
  { ok: 1, part: 'caliper', kmh: 130, fault: 'none', wet: false, sq: ['Je në një zbritje të gjatë mali. Si frenon?', ['E mbaj frenin shtypur gjatë gjithë rrugës', 'Me marsh të ulët dhe frenim me ndërprerje', 'Në folë, që të kursej naftë'], 'Motori e mban makinën dhe frenat kanë kohë të ftohen. Në folë e gjithë pesha bie te frenat.'], en: ['You are on a long mountain descent. How do you brake?', ['Keep the brake pressed all the way', 'In a low gear, braking in stages', 'In neutral, to save fuel'], 'The engine holds the car back and the brakes have time to cool. In neutral the brakes carry everything.'] },
  { ok: 2, part: 'pads', kmh: 50, fault: 'worn', wet: false, sq: ['Kur frenon dëgjohet metal mbi metal. Çfarë bën?', ['Vazhdoj, do të kalojë vetë', 'I spërkas me vaj që të heshtin', 'Nuk e përdor makinën derisa të ndreqen'], 'Jastëkët kanë mbaruar dhe disku po dëmtohet. Vaji te frenat është shumë i rrezikshëm.'], en: ['You hear metal on metal when braking. What do you do?', ['Carry on, it will pass', 'Spray them with oil to quiet them', 'Do not use the car until they are fixed'], 'The pads are finished and the disc is being damaged. Oil on brakes is very dangerous.'] },
];
