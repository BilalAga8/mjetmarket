// Kapitulli 6: Kambio dhe friksioni. Tekstet, shqip dhe anglisht.
export const T6 = {
  sq: {
    chap: 'Modeli 3D 6 nga 10', title: 'Kambio dhe friksioni', lead: 'Zgjidh një marsh dhe shtyp gazin. Dhëmbëzorët në ngjyrë portokalli janë ata që mbajnë forcën.',
    gas: 'Gazi', gear: 'Marshi', auto: 'Pedali: shtypet vetë', manual: 'Pedali: e shtyp unë', press: 'Shtyp friksionin', release: 'Lësho friksionin', restart: 'Ndize përsëri', worn: 'Friksioni: i konsumuar', ok: 'Friksioni: i ri',
    checkT: 'Si t’i provosh para se të paguash', nextN: 'Frenat', show: 'Ma trego te kambio',
    note: 'Model i thjeshtuar i një kambioje manuale. Rrotullimi tregohet shumë më ngadalë se në të vërtetë.',
  },
  en: {
    chap: '3D model 6 of 10', title: 'Gearbox and clutch', lead: 'Pick a gear and press the accelerator. The orange gears are the ones carrying the force.',
    gas: 'Accelerator', gear: 'Gear', auto: 'Pedal: automatic', manual: 'Pedal: I press it', press: 'Press the clutch', release: 'Release the clutch', restart: 'Start again', worn: 'Clutch: worn', ok: 'Clutch: new',
    checkT: 'How to test them before you pay', nextN: 'Brakes', show: 'Show me on the gearbox',
    note: 'Simplified model of a manual gearbox. The rotation is shown much slower than in reality.',
  },
};

/** @param {{ stalled: boolean, grind: string, pedal: boolean, gear: string, worn: boolean, gas: number, rpm: number, kmh: number }} s */
export function gearState(s) {
  if (s.stalled) return 'stall';
  if (s.grind) return s.grind === 'moving' ? 'moving' : 'grind';
  if (s.pedal) return 'pressed';
  if (s.gear === 'N') return 'neutral';
  if (s.worn && s.gas > 25) return 'slip';
  if (s.gear === 'R') return 'reverse';
  if (s.gear === '1' || s.gear === '2') return s.rpm > 3000 ? 'shiftup' : 'low';
  return s.rpm < 1100 ? 'lug' : 'high';
}
export const GEAR_STATES = {
  neutral: { sq: ['Në folë', 'Motori rrotullohet, por asnjë marsh nuk është lidhur. Rrota nuk merr forcë.'], en: ['Neutral', 'The engine turns but no gear is connected. The wheel gets no force.'] },
  pressed: { sq: ['Friksioni i shtypur', 'Pllaka largohet nga disku. Motori dhe kambio janë të ndarë, ndaj mund të ndërrosh marsh.'], en: ['Clutch pressed', 'The plate moves away from the disc. Engine and gearbox are apart, so you can change gear.'] },
  low: { sq: ['Shumë forcë, pak shpejtësi', 'Dhëmbëzori i vogël rrotullon të madhin. Ashtu niset makina dhe ngjit të përpjetat.'], en: ['Much force, little speed', 'The small gear turns the big one. That is how a car sets off and climbs hills.'] },
  shiftup: { sq: ['Koha të ndërrosh marsh', 'Motori rrotullohet shpejt, por makina nuk ecën më shumë. Kalo në një marsh më të lartë.'], en: ['Time to change gear', 'The engine spins fast but the car goes no faster. Move to a higher gear.'] },
  high: { sq: ['Pak forcë, shumë shpejtësi', 'Rrota rrotullohet shpejt me motorin e qetë. Kështu harxhon më pak në rrugë të hapur.'], en: ['Little force, much speed', 'The wheel turns fast while the engine stays calm. That uses less fuel on the open road.'] },
  lug: { sq: ['Marsh tepër i lartë', 'Motori mezi e shtyn makinën dhe dridhet. Ul marshin.'], en: ['Gear too high', 'The engine can barely push the car and shakes. Change down.'] },
  reverse: { sq: ['Mbrapa', 'Një dhëmbëzor i tretë hyn në mes dhe e kthen drejtimin e rrotullimit.'], en: ['Reverse', 'A third gear steps in between and flips the direction of rotation.'] },
  stall: { bad: true, sq: ['Motori u fik', 'Friksioni u lëshua shumë shpejt, me pak gaz ose me marsh të lartë. Shtyp friksionin, vendos të parin dhe lëshoje ngadalë.'], en: ['The engine stalled', 'The clutch was released too fast, with little gas or in a high gear. Press the clutch, pick first and release it slowly.'] },
  grind: { bad: true, sq: ['Kërrr! Marshi nuk hyn', 'Pa friksion, dhëmbët rrotullohen me shpejtësi të ndryshme dhe godasin njëri-tjetrin. Shtyp friksionin më parë.'], en: ['Crunch! The gear will not go in', 'Without the clutch the teeth turn at different speeds and hit each other. Press the clutch first.'] },
  moving: { bad: true, sq: ['Makina po lëviz', 'Mbrapa futet vetëm kur makina ka ndaluar plotësisht. Kalo në N dhe prit të ndalojë, përndryshe dëmton kambion.'], en: ['The car is moving', 'Reverse goes in only when the car has stopped completely. Go to N and wait, or you will damage the gearbox.'] },
  slip: { bad: true, sq: ['Friksioni rrëshqet', 'Motori çohet, por makina nuk shpejton. Disku nxehet dhe vjen erë e djegur. Duhet ndërruar.'], en: ['The clutch is slipping', 'The engine revs but the car does not speed up. The disc overheats and smells burnt. It needs replacing.'] },
};

export const GEAR_PARTS = {
  pedal: { sq: ['Pedali i friksionit', 'E ndan motorin nga kambio.', 'nëse makina "kap" vetëm kur pedali është pothuajse lart, friksioni mund të jetë në fund.'], en: ['Clutch pedal', 'Separates the engine from the gearbox.', 'if the car only bites when the pedal is almost up, the clutch may be near its end.'] },
  disc: { sq: ['Disku i friksionit', 'Shtrëngohet mes volantit dhe pllakës dhe e çon forcën te kambio.', 'pyet kur është ndërruar. Puna është e gjatë, ndaj kushton më shumë se vetë pjesa.'], en: ['Clutch disc', 'Is squeezed between the flywheel and the plate and passes the force to the gearbox.', 'ask when it was replaced. The job is long, so it costs more than the part itself.'] },
  plate: { sq: ['Pllaka shtypëse', 'Një sustë e fortë që e mban diskun të shtrënguar.', 'pedali shumë i rëndë ose që dridhet tregon se kompleti është lodhur.'], en: ['Pressure plate', 'A strong spring that keeps the disc squeezed.', 'a very heavy or shaking pedal means the kit is worn.'] },
  bearing: { sq: ['Kushineta e friksionit', 'E shtyn pllakën kur shkel pedalin.', 'zhurmë që del vetëm kur e shtyp pedalin vjen zakonisht nga kjo.'], en: ['Release bearing', 'Pushes the plate when you press the pedal.', 'a noise that appears only when you press the pedal usually comes from this.'] },
  flywheel: { sq: ['Volanti i motorit', 'Rrotullohet me motorin. Shumë dizelë kanë volant të dyfishtë, me susta brenda.', 'trokitje kur e fik motorin mund të tregojë volant të dyfishtë të konsumuar. Është i shtrenjtë.'], en: ['Flywheel', 'Turns with the engine. Many diesels have a dual-mass one, with springs inside.', 'a knock when you switch off can mean a worn dual-mass flywheel. It is expensive.'] },
  input: { sq: ['Boshti hyrës', 'Merr rrotullimin nga friksioni.', 'në folë, zhurma që zhduket kur shtyp friksionin vjen nga kushinetat e kambios.'], en: ['Input shaft', 'Takes the rotation from the clutch.', 'in neutral, a noise that disappears when you press the clutch comes from the gearbox bearings.'] },
  output: { sq: ['Dhëmbëzorët e marsheve', 'Çdo çift jep një raport tjetër mes forcës dhe shpejtësisë.', 'marshi që del vetë gjatë rrugës është shenjë e keqe. Kambio duhet hapur.'], en: ['Gear pairs', 'Each pair gives a different balance of force and speed.', 'a gear that jumps out by itself while driving is a bad sign. The gearbox must be opened.'] },
  synchro: { sq: ['Sinkronizuesit', 'Barazojnë shpejtësinë para se marshi të hyjë.', 'kalo shpejt nga i treti në të dytin. Nëse kërcet edhe me friksion të shtypur, janë konsumuar.'], en: ['Synchronisers', 'Match the speeds before the gear goes in.', 'change quickly from third to second. If it crunches even with the clutch pressed, they are worn.'] },
  fork: { sq: ['Pirunët e marsheve', 'Lëvizin sinkronizuesit kur ti lëviz levën.', 'leva e lirshme shpesh ka vetëm tela ose nyje të konsumuara, që janë të lira.'], en: ['Shift forks', 'Move the synchronisers when you move the lever.', 'a loose lever often has only worn cables or joints, which are cheap.'] },
  diff: { sq: ['Diferenciali', 'E ndan forcën te dy rrotat dhe i lë të kthehen me shpejtësi të ndryshme në kthesa.', 'ulërimë që rritet me shpejtësinë mund të vijë prej tij ose nga kushinetat e rrotave.'], en: ['Differential', 'Splits the force between two wheels and lets them turn at different speeds in bends.', 'a howl that grows with speed can come from it or from the wheel bearings.'] },
};

export const GEAR_CHECK = [
  { sq: ['Prova e rrëshqitjes', 'Në rrugë të sheshtë e bosh, me marsh të katërt dhe shpejtësi të ulët, shtyp gazin. Nëse motori çohet pa u shpejtuar makina, friksioni rrëshqet.'], en: ['The slip test', 'On a flat empty road, in fourth gear at low speed, press the accelerator. If the engine revs but the car does not speed up, the clutch slips.'] },
  { sq: ['Dëgjo në folë', 'Me motor ndezur shtyp dhe lësho friksionin disa herë. Zhurma që ndryshon tregon një kushinetë.'], en: ['Listen in neutral', 'With the engine running, press and release the clutch a few times. A noise that changes points to a bearing.'] },
  { sq: ['Të gjitha marshet', 'Provoji lart e poshtë, edhe mbrapa. Asnjë nuk duhet të kërcasë, të ngecë ose të dalë vetë.'], en: ['Every gear', 'Try them up and down, reverse too. None should crunch, stick or jump out.'] },
  { sq: ['Nëse është automatike', 'Nga P në D dhe R duhet të lidhet shpejt e butë. Goditjet dhe vonesat kushtojnë shumë. Kërko faturën e ndërrimit të vajit të kambios.'], en: ['If it is automatic', 'From P to D and R it should connect quickly and smoothly. Jerks and delays cost a lot. Ask for the gearbox oil change receipt.'] },
];

export const GEAR_QUIZ = [
  { ok: 0, part: 'disc', gear: '4', gas: 80, worn: true, sq: ['Shtyp gazin, motori çohet, por makina nuk shpejton. Çfarë dyshon?', ['Friksioni rrëshqet', 'Bateria është bosh', 'Gomat janë të reja'], 'Disku nuk kap më mirë, ndaj forca humbet si nxehtësi.'], en: ['You press the accelerator, the engine revs, but the car does not speed up. What do you suspect?', ['The clutch is slipping', 'The battery is flat', 'The tyres are new'], 'The disc no longer grips, so the force is lost as heat.'] },
  { ok: 2, part: 'output', gear: '1', gas: 45, worn: false, sq: ['Pse nisesh me marshin e parë?', ['Sepse harxhon më pak naftë', 'Sepse makina shkon më shpejt', 'Sepse rrota merr më shumë forcë'], 'Dhëmbëzori i vogël rrotullon një të madh: më ngadalë, por me shumë më tepër forcë.'], en: ['Why do you set off in first gear?', ['Because it uses less fuel', 'Because the car goes faster', 'Because the wheel gets more force'], 'The small gear turns a big one: slower, but with much more force.'] },
  { ok: 1, part: 'bearing', gear: 'N', gas: 0, worn: false, sq: ['Dëgjohet zhurmë vetëm kur e mban friksionin të shtypur. Çfarë mund të jetë?', ['Diferenciali', 'Kushineta e friksionit', 'Pompa e vajit'], 'Ajo punon vetëm kur pedali është i shtypur.'], en: ['You hear a noise only while the clutch is pressed. What could it be?', ['The differential', 'The release bearing', 'The oil pump'], 'It works only when the pedal is pressed.'] },
  { ok: 1, part: 'synchro', gear: '2', gas: 30, worn: false, sq: ['Marshi i dytë kërcet, edhe pse e shtyp mirë friksionin. Cila pjesë është konsumuar?', ['Volanti i motorit', 'Sinkronizuesi', 'Pedali'], 'Ai duhet të barazojë shpejtësitë para se marshi të hyjë.'], en: ['Second gear crunches even with the clutch fully pressed. Which part is worn?', ['The flywheel', 'The synchroniser', 'The pedal'], 'It should match the speeds before the gear goes in.'] },
  { ok: 2, part: 'pedal', gear: '1', gas: 20, worn: false, sq: ['Cila sjellje e konsumon friksionin më shpejt?', ['Ndërrimi i marsheve me pedal deri në fund', 'Qëndrimi në folë te semafori', 'Mbajtja e këmbës mbi pedal gjatë ecjes'], 'Edhe një shtypje e lehtë e liron pak diskun, dhe ai fërkohet gjatë gjithë rrugës.'], en: ['Which habit wears the clutch fastest?', ['Changing gear with the pedal fully down', 'Waiting in neutral at the lights', 'Resting your foot on the pedal while driving'], 'Even a light press loosens the disc a little, and it rubs all the way.'] },
];
