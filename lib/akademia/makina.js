// Kapitulli 1: Njihu me makinën. Tekstet, shqip dhe anglisht.
export const T1 = {
  sq: {
    chap: 'Modeli 3D 1 nga 10', title: 'Njihu me makinën', lead: 'Ku ndodhet çdo pjesë dhe çfarë bën. Rrotulloje makinën, shiko brenda dhe prek pjesët.',
    inside: 'Shiko brenda', shut: 'Mbylle trupin', play: 'Lëviz', stop: 'Ndalo', steer: 'Ktheje timonin',
    note: 'Model i thjeshtuar i një sedani me tërheqje para. Te makina jote disa pjesë mund të jenë në vend tjetër.',
    checkT: 'Një xhiro rreth makinës, para se ta blesh', nextN: 'Motori', nextGo: 'Vazhdo te motori',
  },
  en: {
    chap: '3D model 1 of 10', title: 'Meet the car', lead: 'Where each part is and what it does. Turn the car, look inside and tap the parts.',
    inside: 'Look inside', shut: 'Close the body', play: 'Drive', stop: 'Stop', steer: 'Turn the steering wheel',
    note: 'Simplified model of a front-wheel-drive sedan. In your car some parts may sit elsewhere.',
    checkT: 'One walk around the car, before you buy it', nextN: 'The engine', nextGo: 'Continue to the engine',
  },
};

export const CAR_PARTS = {
  engine: { sq: ['Motori', 'E kthen karburantin në lëvizje. Te shumica e makinave ndodhet përpara.', 'ndize të ftohtë dhe dëgjo. Trokitjet dhe dridhjet duan mekanik.'], en: ['Engine', 'Turns fuel into motion. In most cars it sits at the front.', 'start it cold and listen. Knocks and shaking need a mechanic.'] },
  gearbox: { sq: ['Kambio', 'Zgjedh sa forcë dhe sa shpejtësi shkon te rrotat.', 'provoji të gjitha marshet, edhe mbrapa. Duhet të hyjnë pa zhurmë dhe pa forcë.'], en: ['Gearbox', 'Chooses how much force and speed goes to the wheels.', 'try every gear, reverse too. They should go in without noise or force.'] },
  shafts: { sq: ['Gjysmëboshtet', 'E çojnë rrotullimin nga kambio te rrotat e para.', 'ktheje timonin deri në fund dhe nisu ngadalë. Një kërcitje e përsëritur tregon konsumim.'], en: ['Drive shafts', 'Carry the rotation from the gearbox to the front wheels.', 'turn the wheel fully and move off slowly. A repeated clicking means wear.'] },
  battery: { sq: ['Bateria', 'Jep rrymën për ndezjen, dritat dhe pajisjet.', 'nëse motori vërtitet ngadalë kur e ndez, bateria mund të jetë e dobët.'], en: ['Battery', 'Gives power for starting, the lights and the electronics.', 'if the engine turns over slowly when starting, the battery may be weak.'] },
  radiator: { sq: ['Radiatori', 'Ftoh lëngun që e mban motorin në temperaturë të duhur.', 'shiko për rrjedhje dhe treguesin e temperaturës. Mos e hap kurrë tapën me motor të nxehtë.'], en: ['Radiator', 'Cools the fluid that keeps the engine at the right temperature.', 'look for leaks and watch the temperature gauge. Never open the cap while the engine is hot.'] },
  brakes: { sq: ['Frenat', 'Pllakat shtrëngojnë disqet dhe makina ndalon.', 'provoji me shpejtësi të ulët, në vend bosh. Makina duhet të ndalojë drejt, pa dridhje dhe pa zhurmë metali.'], en: ['Brakes', 'The pads squeeze the discs and the car stops.', 'try them at low speed in an empty place. The car must stop straight, with no shaking or metal noise.'] },
  suspension: { sq: ['Amortizatorët dhe sustat', 'Thithin gropat dhe i mbajnë gomat në rrugë.', 'shtype fort një cep të makinës dhe lëshoje. Nëse vazhdon të tundet, amortizatori mund të jetë konsumuar.'], en: ['Shock absorbers and springs', 'Soak up bumps and keep the tyres on the road.', 'push down hard on one corner and let go. If it keeps bouncing, the shock absorber may be worn.'] },
  tyres: { sq: ['Gomat', 'E vetmja pjesë që prek rrugën.', 'konsumimi vetëm në një anë tregon problem me drejtimin ose varjen. Shiko edhe vitin e prodhimit në anë të gomës.'], en: ['Tyres', 'The only part that touches the road.', 'wear on one side only points to an alignment or suspension problem. Check the year of manufacture on the sidewall too.'] },
  steering: { sq: ['Timoni', 'Lëvizja e tij shkon te kremaliera, që i kthen rrotat e para.', 'në rrugë të drejtë makina nuk duhet të tërheqë anash dhe timoni nuk duhet të dridhet.'], en: ['Steering', 'Its movement goes to the steering rack, which turns the front wheels.', 'on a straight road the car should not pull to one side and the wheel should not shake.'] },
  exhaust: { sq: ['Marmita dhe katalizatori', 'I nxjerrin gazrat jashtë, i pastrojnë dhe ulin zhurmën.', 'shiko nën makinë që katalizatori të jetë aty. Disa makina shiten pa të.'], en: ['Exhaust and catalytic converter', 'Take the gases out, clean them and cut the noise.', 'look under the car to see that the catalytic converter is there. Some cars are sold without it.'] },
  tank: { sq: ['Serbatori', 'Mban karburantin, zakonisht nën ndenjëset e pasme.', 'era e karburantit brenda ose pranë makinës është shenjë rrjedhjeje. Mos e blej pa u parë.'], en: ['Fuel tank', 'Holds the fuel, usually under the rear seats.', 'a smell of fuel in or near the car is a sign of a leak. Do not buy it before it is checked.'] },
  body: { sq: ['Trupi i makinës', 'Mbron njerëzit dhe mban gjithçka bashkë.', 'krahaso hapësirat mes dyerve dhe nuancën e bojës. Ndryshimet mund të tregojnë aksident.'], en: ['Car body', 'Protects the people and holds everything together.', 'compare the gaps between the doors and the shade of the paint. Differences can point to an accident.'] },
};

export const CAR_CHECK = [
  { sq: ['Në dritë dite', 'Mos e shiko makinën në shi ose natën. Uji dhe errësira fshehin gërvishtjet dhe bojën e re.'], en: ['In daylight', 'Do not view the car in rain or at night. Water and darkness hide scratches and new paint.'] },
  { sq: ['Numri i shasisë', 'VIN-i në makinë dhe në dokumente duhet të jetë i njëjti. Nëse nuk përputhet, mos e blej.'], en: ['The VIN', 'The VIN on the car and on the papers must be the same. If they do not match, do not buy it.'] },
  { sq: ['Kilometrat', 'Krahasoji me faturat e servisit dhe me konsumimin e timonit, pedaleve dhe ndenjëses.'], en: ['The mileage', 'Compare it with the service receipts and the wear on the steering wheel, pedals and seat.'] },
  { sq: ['Prova në rrugë', 'Ngite vetë: ndezje, marshe, frena, timon. Pastaj çoje te një mekanik që e zgjedh ti, jo shitësi.'], en: ['The test drive', 'Drive it yourself: start, gears, brakes, steering. Then take it to a mechanic chosen by you, not the seller.'] },
];

export const CAR_QUIZ = [
  { ok: 0, part: 'shafts', sq: ['Cila pjesë e çon rrotullimin nga kambio te rrotat e para?', ['Gjysmëboshtet', 'Amortizatorët dhe sustat', 'Marmita dhe katalizatori'], 'Kambio i rrotullon gjysmëboshtet dhe ata rrotullojnë rrotat.'], en: ['Which part carries rotation from the gearbox to the front wheels?', ['The drive shafts', 'The shock absorbers and springs', 'The exhaust and catalytic converter'], 'The gearbox turns the drive shafts, and they turn the wheels.'] },
  { ok: 2, part: 'tyres', sq: ['Goma është konsumuar vetëm në një anë. Çfarë dyshon?', ['Bateria është e dobët', 'Karburanti është i keq', 'Drejtimi ose varja ka problem'], 'Kur rrota nuk qëndron drejt, goma hahet vetëm nga një anë.'], en: ['A tyre is worn on one side only. What do you suspect?', ['The battery is weak', 'The fuel is bad', 'An alignment or suspension problem'], 'When the wheel does not sit straight, the tyre wears on one side only.'] },
  { ok: 1, part: 'radiator', sq: ['Motori është i nxehtë. Çfarë bën me tapën e lëngut ftohës?', ['E hap shpejt që të dalë avulli', 'Nuk e hap, pres të ftohet', 'E hap dhe shtoj ujë të ftohtë'], 'Lëngu është nën presion dhe të djeg rëndë. Prit derisa motori të ftohet plotësisht.'], en: ['The engine is hot. What do you do with the coolant cap?', ['Open it fast to let the steam out', 'Leave it closed and wait until it cools', 'Open it and add cold water'], 'The fluid is under pressure and can burn you badly. Wait until the engine is fully cold.'] },
  { ok: 1, part: 'body', sq: ['VIN-i në makinë nuk përputhet me dokumentet. Çfarë bën?', ['Kërkoj një ulje të vogël çmimi', 'Nuk e blej makinën', 'E blej dhe i ndërroj dokumentet'], 'Mospërputhja mund të tregojë makinë të vjedhur ose dokumente të rreme.'], en: ['The VIN on the car does not match the papers. What do you do?', ['Ask for a small discount', 'Do not buy the car', 'Buy it and change the papers'], 'A mismatch can mean a stolen car or false papers.'] },
  { ok: 2, part: 'suspension', sq: ['Shtyp cepin e makinës dhe ajo vazhdon të tundet. Cila pjesë mund të jetë konsumuar?', ['Serbatori i karburantit', 'Radiatori', 'Amortizatori'], 'Amortizatori duhet ta ndalojë lëkundjen menjëherë.'], en: ['You push down a corner of the car and it keeps bouncing. Which part may be worn?', ['The fuel tank', 'The radiator', 'The shock absorber'], 'The shock absorber should stop the bouncing at once.'] },
];
