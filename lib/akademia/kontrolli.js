// Kapitulli 10: Kontrolli para blerjes. Tekstet, shqip dhe anglisht.
export const T10 = {
  sq: {
    chap: 'Modeli 3D 10 nga 10', title: 'Kontrolli para blerjes', lead: 'Tre makina, tre shitës. Prek 10 pikat, gjej defektet dhe vendos vetë.',
    car: 'Makina', found: 'Riparime të gjetura', done: 'Kontrolluar', tapHint: 'Prek një numër mbi makinë ose këtu poshtë.', decide: 'Çfarë vendos?', buy: 'E blej', deal: 'Ul çmimin', leave: 'Largohem', again: 'Provoje përsëri', nextCar: 'Makina tjetër', missed: 'Nuk e kontrollove', review: 'Rishiko kapitullin',
    listT: 'Lista jote për te shitësi', listN: 'Hape këtë faqe në telefon kur shkon ta shohësh makinën. Shenjat ruhen në këtë telefon.', reset: 'Fshi shenjat', of: 'nga',
    endT: 'I pe të gjitha modelet 3D', endP: 'Tani di si punon një makinë dhe ku të shohësh para se të paguash.', find: 'Kërko makina', vin: 'Kontrollo VIN', all: 'Kthehu te kursi', show: 'Ma trego te makina',
    note: 'Makinat, çmimet dhe riparimet janë shembuj të shpikur për mësim. Për një makinë të vërtetë merr çmimin nga mekaniku yt dhe, para se të paguash, çoje në një servis që e zgjedh ti.',
  },
  en: {
    chap: '3D model 10 of 10', title: 'Pre-purchase check', lead: 'Three cars, three sellers. Tap the 10 points, find the faults and decide for yourself.',
    car: 'Car', found: 'Repairs found', done: 'Checked', tapHint: 'Tap a number on the car or below.', decide: 'What do you decide?', buy: 'Buy it', deal: 'Ask for less', leave: 'Walk away', again: 'Try again', nextCar: 'Next car', missed: 'You did not check', review: 'Review the chapter',
    listT: 'Your list for the seller visit', listN: 'Open this page on your phone when you go to see the car. The ticks are kept on this phone.', reset: 'Clear the ticks', of: 'of',
    endT: 'You have seen all the 3D models', endP: 'Now you know how a car works and where to look before you pay.', find: 'Search cars', vin: 'Check a VIN', all: 'Back to the course', show: 'Show me on the car',
    note: 'The cars, prices and repairs are examples invented for learning. For a real car get the price from your mechanic and, before you pay, take it to a workshop that you choose.',
  },
};

/** Pikat e kontrollit: vendi mbi makinë, pjesa që ndriçohet dhe kapitulli ku mësohet. */
export const POINTS = {
  papers: { at: [0.95, 1.16, -0.45], part: '', href: null, sq: 'Dokumentet dhe VIN', en: 'Papers and VIN' },
  paint: { at: [-0.45, 0.62, 0.95], part: '', href: '/akademia/makina', sq: 'Boja dhe karroceria', en: 'Paint and body' },
  engine: { at: [1.5, 0.98, 0.1], part: 'engine', href: '/akademia/motori', sq: 'Motori në të ftohtë', en: 'Engine from cold' },
  leaks: { at: [0.72, 0.12, 0.85], part: 'engine', href: '/akademia/vaji', sq: 'Vaji dhe rrjedhjet', en: 'Oil and leaks' },
  tyres: { at: [1.36, 0.33, 0.98], part: 'tyres', href: '/akademia/amortizatoret', sq: 'Gomat', en: 'Tyres' },
  shocks: { at: [-1.36, 0.92, 0.9], part: 'suspension', href: '/akademia/amortizatoret', sq: 'Amortizatorët', en: 'Shock absorbers' },
  brakes: { at: [-1.36, 0.33, 0.98], part: 'brakes', href: '/akademia/frenat', sq: 'Frenat', en: 'Brakes' },
  gearbox: { at: [0.72, 0.6, 0.95], part: 'gearbox', href: '/akademia/kambio', sq: 'Kambio dhe friksioni', en: 'Gearbox and clutch' },
  dash: { at: [0.6, 0.98, 0.62], part: 'steering', href: '/akademia/kroskoti', sq: 'Kroskoti dhe kilometrat', en: 'Dashboard and mileage' },
  exhaust: { at: [-2.25, 0.22, 0.8], part: 'exhaust', href: '/akademia/karburanti', sq: 'Tymi i marmitës', en: 'Exhaust smoke' },
};
/** @typedef {keyof typeof POINTS} Point */
/** @typedef {{ v: 0 | 1 | 2, cost?: number, sq: string, en: string }} Finding */

const ok = (/** @type {string} */ sq, /** @type {string} */ en) => /** @type {Finding} */ ({ v: 0, sq, en });
const fix = (/** @type {number} */ cost, /** @type {string} */ sq, /** @type {string} */ en) => /** @type {Finding} */ ({ v: 1, cost, sq, en });
const bad = (/** @type {string} */ sq, /** @type {string} */ en) => /** @type {Finding} */ ({ v: 2, sq, en });
/** @type {{ id: string, color: string, price: number, right: 'buy' | 'deal' | 'leave', sq: string[], en: string[], why: { sq: string, en: string }, points: Record<Point, Finding> }[]} */
export const CARS = [
  {
    id: 'A', color: '#2f66b3', price: 7900, right: 'buy',
    sq: ['2016, 142.000 km', '"Shikoje sa të duash. I kam të gjitha faturat."'], en: ['2016, 142,000 km', '"Look as long as you like. I have all the bills."'],
    why: { sq: 'Makinë e ndershme. Gomat dhe jastëkët janë konsum normal, mund të kërkosh një ulje të vogël për to. Para pagesës bëj kontrollin në servis.', en: 'An honest car. Tyres and pads are normal wear, you can ask for a small discount for them. Have a workshop check it before you pay.' },
    points: {
      papers: ok('VIN-i në makinë është i njëjtë me dokumentet. Shitësi është pronari.', 'The VIN on the car matches the papers. The seller is the owner.'),
      paint: ok('E njëjta ngjyrë kudo dhe hapësira të barabarta mes dyerve.', 'The same colour everywhere and even gaps between the doors.'),
      engine: ok('Motori ishte i ftohtë. U ndez menjëherë dhe punon qetë.', 'The engine was cold. It started at once and runs smoothly.'),
      leaks: ok('Poshtë është thatë dhe niveli i vajit është mes MIN dhe MAX.', 'It is dry underneath and the oil level is between MIN and MAX.'),
      tyres: fix(280, 'Dy gomat e para janë në 2 mm. Duhen ndërruar para dimrit.', 'The two front tyres are at 2 mm. They need changing before winter.'),
      shocks: ok('Cepi kthehet dhe ndalet. Asnjë trokitje në gunga.', 'The corner comes back and stops. No knocks over bumps.'),
      brakes: fix(90, 'Pedali është i fortë. Jastëkët e pasmë janë gati në fund.', 'The pedal is firm. The rear pads are almost finished.'),
      gearbox: ok('Marshet hyjnë lehtë dhe friksioni nuk rrëshqet.', 'The gears go in easily and the clutch does not slip.'),
      dash: ok('Dritat ndizen dhe fiken siç duhet. Kilometrat përputhen me faturat.', 'The lights come on and go out as they should. The mileage matches the bills.'),
      exhaust: ok('Pak avull në të ftohtë, pastaj asgjë.', 'A little steam from cold, then nothing.'),
    },
  },
  {
    id: 'B', color: '#8a9099', price: 5500, right: 'deal',
    sq: ['2012, 218.000 km', '"Është pak e lodhur, por motori është i fortë."'], en: ['2012, 218,000 km', '"It is a bit tired, but the engine is strong."'],
    why: { sq: 'Baza është e mirë, por ka rreth 1.450 € punë. Tregoja shitësit listën dhe zbrite nga çmimi: një ofertë rreth 4.000 € ka kuptim.', en: 'The base is good, but it needs about €1,450 of work. Show the seller the list and take it off the price: an offer around €4,000 makes sense.' },
    points: {
      papers: ok('VIN-i përputhet. Pyet edhe për gjoba, taksa dhe kredi të papaguara.', 'The VIN matches. Ask about unpaid fines, taxes and loans too.'),
      paint: ok('Disa gërvishtje të vogla, por boja është origjinale.', 'A few small scratches, but the paint is original.'),
      engine: ok('Ndizet mirë në të ftohtë dhe nuk ka zhurma metalike.', 'Starts well from cold and there are no metallic noises.'),
      leaks: fix(150, 'Pak vaj te kapaku i valvulave. Duhet ndërruar guarnicioni.', 'A little oil at the valve cover. The gasket needs changing.'),
      tyres: ok('Goma të mira, 6 mm, të prodhuara para 2 vjetësh.', 'Good tyres, 6 mm, made 2 years ago.'),
      shocks: fix(320, 'Pas shtytjes makina lëkundet disa herë. Amortizatorët e pasmë janë konsumuar.', 'After a push the car bounces several times. The rear shock absorbers are worn.'),
      brakes: fix(230, 'Timoni dridhet kur frenon. Disqet dhe jastëkët e parë duhen ndërruar.', 'The steering shakes when braking. The front discs and pads need changing.'),
      gearbox: fix(750, 'Në marshin e katërt turat ngjiten, por makina jo. Friksioni po mbaron.', 'In fourth gear the revs climb but the car does not. The clutch is wearing out.'),
      dash: ok('Asnjë dritë dhe testet e lexuesit janë gati. Kilometrat duken të vërteta.', 'No lights and the reader tests are ready. The mileage looks genuine.'),
      exhaust: ok('Asnjë tym i dukshëm me motor të ngrohtë.', 'No visible smoke with a warm engine.'),
    },
  },
  {
    id: 'C', color: '#8f1d1d', price: 9500, right: 'leave',
    sq: ['2015, 96.000 km', '"Si e re! Por vendos sot, kam edhe një blerës tjetër."'], en: ['2015, 96,000 km', '"Like new! But decide today, I have another buyer."'],
    why: { sq: 'VIN-i nuk përputhet, ka shenja përplasjeje, airbagu mund të jetë fshehur dhe kilometrat duken të ulura. Asnjë ulje çmimi nuk e rregullon këtë. Nxitimi i shitësit është shenjë më vete.', en: 'The VIN does not match, there are signs of a crash, the airbag may be hidden and the mileage looks rolled back. No discount fixes that. A seller in a hurry is a sign in itself.' },
    points: {
      papers: bad('Numri VIN te karroceria nuk është i njëjtë me dokumentet. Mos paguaj asgjë.', 'The VIN on the body is not the same as in the papers. Do not pay anything.'),
      paint: bad('Dera ka nuancë tjetër dhe hapësirat nuk janë të barabarta. Ka pasur përplasje.', 'The door has a different shade and the gaps are uneven. It has been in a crash.'),
      engine: fix(0, 'Punon qetë, por ishte i ngrohtë kur erdhe. Pyet pse e kishin ndezur.', 'Runs smoothly, but it was warm when you arrived. Ask why they had started it.'),
      leaks: fix(0, 'Motori është larë dhe shkëlqen. Mund të fshehë rrjedhje, kontrolloje pas xhiros.', 'The engine has been washed and shines. That can hide leaks, look again after the drive.'),
      tyres: fix(300, 'Goma e parë është ngrënë vetëm në njërën anë. Rrota nuk është e drejtuar mirë.', 'The front tyre is worn on one side only. The wheel is not aligned.'),
      shocks: fix(0, 'Lëkundja ndalet, por dëgjohet një trokitje te rrota e parë.', 'The bouncing stops, but there is a knock at the front wheel.'),
      brakes: ok('Pedali është i fortë dhe makina ndalon.', 'The pedal is firm and the car stops.'),
      gearbox: ok('Marshet hyjnë pa zhurmë.', 'The gears go in without noise.'),
      dash: bad('Drita e airbagut nuk ndizet fare me kontakt. Timoni dhe pedalet janë shumë të konsumuara për 96.000 km.', 'The airbag light never comes on with the ignition. The steering wheel and pedals are very worn for 96,000 km.'),
      exhaust: ok('Asnjë tym i dukshëm.', 'No visible smoke.'),
    },
  },
];

export const LIST = [
  { sq: 'Në telefon, para se të nisesh', en: 'On the phone, before you go', items: [
    { id: 'cold', sq: 'I kërkova të mos e ndezë motorin para se të vij', en: 'I asked not to start the engine before I arrive' }, { id: 'vin', sq: 'Kërkova numrin VIN dhe e kontrollova', en: 'I asked for the VIN and checked it' }, { id: 'day', sq: 'Do ta shoh ditën, në vend të thatë', en: 'I will see it in daylight, in a dry place' } ] },
  { sq: 'Dokumentet', en: 'Papers', items: [
    { id: 'match', sq: 'VIN-i në makinë është i njëjtë me dokumentet', en: 'The VIN on the car matches the papers' }, { id: 'owner', sq: 'Shitësi është pronari ose ka prokurë', en: 'The seller is the owner or has written authority' }, { id: 'debt', sq: 'Pyeta për gjoba, taksa dhe kredi', en: 'I asked about fines, taxes and loans' }, { id: 'bills', sq: 'Pashë faturat e servisit', en: 'I saw the service bills' } ] },
  { sq: 'Makina në vend', en: 'The car, standing still', items: [
    { id: 'paint', sq: 'Ngjyra dhe hapësirat e dyerve janë të njëjta kudo', en: 'Colour and door gaps are the same everywhere' }, { id: 'tyres', sq: 'Pashë thellësinë dhe vitin e të katër gomave', en: 'I saw the depth and year of all four tyres' }, { id: 'oil', sq: 'Kontrollova vajin dhe ujin në të ftohtë', en: 'I checked oil and coolant from cold' }, { id: 'under', sq: 'Pashë poshtë makinës për rrjedhje dhe ndryshk', en: 'I looked under the car for leaks and rust' }, { id: 'lights', sq: 'Dritat e kroskotit u ndezën dhe u fikën', en: 'The dashboard lights came on and went out' }, { id: 'obd', sq: 'Lidha lexuesin dhe pashë kodet', en: 'I plugged in the reader and saw the codes' } ] },
  { sq: 'Xhiroja', en: 'The drive', items: [
    { id: 'pedal', sq: 'Pedali i frenit është i fortë para nisjes', en: 'The brake pedal is firm before setting off' }, { id: 'straight', sq: 'Ndalon drejt dhe timoni nuk dridhet', en: 'It stops straight and the steering does not shake' }, { id: 'clutch', sq: 'Friksioni nuk rrëshqet dhe marshet hyjnë lehtë', en: 'The clutch does not slip and the gears go in easily' }, { id: 'knock', sq: 'Asnjë trokitje mbi gunga', en: 'No knocks over bumps' }, { id: 'smoke', sq: 'Asnjë tym blu, i zi ose i bardhë i dendur', en: 'No blue, black or thick white smoke' } ] },
  { sq: 'Para se të paguash', en: 'Before you pay', items: [
    { id: 'shop', sq: 'E pa një mekanik që e zgjodha unë', en: 'A mechanic I chose has seen it' }, { id: 'sum', sq: 'Mblodha riparimet dhe i zbrita nga çmimi', en: 'I added up the repairs and took them off the price' }, { id: 'contract', sq: 'Paguaj vetëm me kontratë, jo paradhënie pa letër', en: 'I pay only with a contract, no deposit without paper' } ] },
];

export const CHECK_QUIZ = [
  { ok: 2, part: 'engine', car: 0, sq: ['Pse duhet ta shohësh motorin të ftohtë?', ['Që të mos digjesh', 'Sepse harxhon më pak', 'Sepse zhurmat, tymi dhe ndezja e vështirë dalin në të ftohtë'], 'Kur motori është i ngrohtë, disa defekte fshihen.'], en: ['Why should you see the engine cold?', ['So you do not burn yourself', 'Because it uses less', 'Because noises, smoke and hard starting show when cold'], 'When the engine is warm, some faults are hidden.'] },
  { ok: 0, part: 'papers', car: 2, sq: ['VIN-i te makina nuk është si në dokumente. Çfarë bën?', ['Largohem dhe nuk paguaj asgjë', 'Kërkoj ulje', 'E blej dhe e rregulloj më vonë'], 'Mund të jetë gabim, por mund të jetë edhe makinë e vjedhur ose e ndërtuar nga dy të tjera.'], en: ['The VIN on the car is not the one in the papers. What do you do?', ['Walk away and pay nothing', 'Ask for a discount', 'Buy it and sort it out later'], 'It may be a mistake, but it may also be a stolen car or one built from two others.'] },
  { ok: 1, part: 'shocks', car: 1, sq: ['Gjete rreth 1.450 € riparime te një makinë 5.500 €. Çfarë bën?', ['Paguaj çmimin e plotë', 'Tregoj listën dhe ul ofertën', 'Nuk them asgjë'], 'Një listë me shifra nga mekaniku është argumenti më i mirë.'], en: ['You found about €1,450 of repairs on a €5,500 car. What do you do?', ['Pay the full price', 'Show the list and lower my offer', 'Say nothing'], 'A list with figures from a mechanic is the best argument.'] },
  { ok: 1, part: 'dash', car: 2, sq: ['Shitësi thotë: "Vendos sot, kam blerës tjetër." Çfarë bën?', ['Jap paradhënie menjëherë', 'Nuk nxitohem dhe e bëj kontrollin deri në fund', 'E blej pa xhiro'], 'Nxitimi është për të mos parë defektet. Makina të tjera ka gjithmonë.'], en: ['The seller says: "Decide today, I have another buyer." What do you do?', ['Pay a deposit at once', 'Do not rush and finish the check', 'Buy it without a drive'], 'The rush is there so you do not see the faults. There are always other cars.'] },
  { ok: 2, part: 'brakes', car: 1, sq: ['Kush duhet ta shohë makinën para se të paguash?', ['Mekaniku i shitësit', 'Askush, mjafton xhiroja', 'Një mekanik që e zgjedh ti'], 'Vetëm në ashensor duken poshtë saj ndryshku, rrjedhjet dhe riparimet e vjetra.'], en: ['Who should see the car before you pay?', ['The seller’s mechanic', 'Nobody, the drive is enough', 'A mechanic that you choose'], 'Only on a lift can you see the rust, leaks and old repairs underneath.'] },
];
