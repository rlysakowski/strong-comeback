// Mapa grup mięśniowych (Przód + Tył ciała) oraz konkretne wskazówki „Gdzie to powinieneś czuć”
// dla wszystkich 79 ćwiczeń w aplikacji Strong Comeback.

export const MUSCLE_GROUPS = {
  chest:       { id: 'chest',       label: 'Klatka piersiowa',              side: 'front' },
  front_delts: { id: 'front_delts', label: 'Barki (przód / bok)',           side: 'front' },
  rear_delts:  { id: 'rear_delts',  label: 'Tył barku / Stożek rotatorów',  side: 'back'  },
  upper_back:  { id: 'upper_back',  label: 'Góra pleców / Łopatki / Najszerszy', side: 'back' },
  serratus:    { id: 'serratus',    label: 'Zębaty przedni (pod pachą / żebra)', side: 'front' },
  biceps:      { id: 'biceps',      label: 'Biceps (przód ramienia)',       side: 'front' },
  triceps:     { id: 'triceps',     label: 'Triceps (tył ramienia)',        side: 'back'  },
  forearms:    { id: 'forearms',    label: 'Przedramiona / Chwyt',          side: 'front' },
  abs:         { id: 'abs',         label: 'Brzuch (prosty i głęboki Core)', side: 'front' },
  obliques:    { id: 'obliques',    label: 'Skośne brzucha (boki talii)',   side: 'front' },
  lower_back:  { id: 'lower_back',  label: 'Dolne plecy / Prostowniki',     side: 'back'  },
  hip_flexors: { id: 'hip_flexors', label: 'Zginacze biodra (przód biodra)', side: 'front' },
  glutes:      { id: 'glutes',      label: 'Pośladki (wielki / średni)',    side: 'back'  },
  quads:       { id: 'quads',       label: 'Czworogłowy uda (przód uda)',   side: 'front' },
  adductors:   { id: 'adductors',   label: 'Przywodziciele (wewn. udo)',    side: 'front' },
  hamstrings:  { id: 'hamstrings',  label: 'Dwugłowy uda (tył uda)',        side: 'back'  },
  calves_foot: { id: 'calves_foot', label: 'Łydka / Mięśnie stopy',         side: 'back'  }
};

export const EXERCISE_MUSCLES = {
  // === FAZA 1: NOGA / REHAB ===
  'ex-quad-sets': {
    primary: ['quads'],
    secondary: [],
    feel: 'Mocne twardnienie przodu lewego uda tuż nad kolanem — stopa i łydka całkowicie luźne.'
  },
  'ex-slr-left': {
    primary: ['quads', 'hip_flexors'],
    secondary: ['abs'],
    feel: 'Przód lewego uda i zginacz biodra; brzuch trzyma lędźwia przyklejone do maty.'
  },
  'ex-side-hip-abd': {
    primary: ['glutes'],
    secondary: ['obliques'],
    feel: 'Pieczenie z boku i górnej części lewego pośladka (NIE przód uda i nie lędźwia!).'
  },
  'ex-clamshells': {
    primary: ['glutes'],
    secondary: ['obliques'],
    feel: 'Wyraźne głębokie pieczenie z boku pośladka (pośladkowy średni) przy otwieraniu kolana.'
  },
  'ex-band-knee-ext': {
    primary: ['quads'],
    secondary: [],
    feel: 'Izolowana, mocna praca przodu lewego uda (szczególnie głowa przyśrodkowa nad kolanem).'
  },
  'ex-prone-hip-ext': {
    primary: ['glutes'],
    secondary: ['hamstrings', 'lower_back'],
    feel: 'Ściśnięcie samego lewego pośladka — jeśli czujesz głównie lędźwia, unoś udo niżej!'
  },
  'ex-adductor-squeeze': {
    primary: ['adductors'],
    secondary: ['abs'],
    feel: 'Wewnętrzna strona obu ud oraz delikatne napięcie dołu brzucha.'
  },
  'ex-cross-glute-bridge': {
    primary: ['glutes', 'hamstrings'],
    secondary: ['abs', 'lower_back'],
    feel: 'Mocne spięcie PRAWEGO pośladka i tyłu prawego uda u góry mostka.'
  },

  // === FAZA 1: CORE ===
  'ex-dead-bug': {
    primary: ['abs'],
    secondary: ['obliques', 'hip_flexors'],
    feel: 'Głęboki pas brzucha (pancerz wokół talii) utrzymujący lędźwia dociśnięte do maty.'
  },
  'ex-plank-3pt': {
    primary: ['abs', 'obliques'],
    secondary: ['glutes', 'front_delts', 'serratus'],
    feel: 'Cały gorset brzucha i pośladki jak sztywna deska — ZERO zapadania się w lędźwiach.'
  },
  'ex-plank-shoulder-taps': {
    primary: ['abs', 'obliques'],
    secondary: ['front_delts', 'serratus', 'chest'],
    feel: 'Boki brzucha walczące przeciwko kołysaniu bioder oraz stabilizujące barki.'
  },
  'ex-side-plank-knees': {
    primary: ['obliques'],
    secondary: ['glutes', 'abs', 'front_delts'],
    feel: 'Dolny bok talii (skośne brzucha) i bok dolnego pośladka — zero napięcia karku!'
  },
  'ex-pallof-press': {
    primary: ['obliques', 'abs'],
    secondary: ['front_delts'],
    feel: 'Głębokie napięcie boków i przodu brzucha stawiających opór skręcaniu przez gumę.'
  },
  'ex-hollow-bent': {
    primary: ['abs'],
    secondary: ['hip_flexors'],
    feel: 'Mocne pieczenie całego przodu brzucha — przy dyskomforcie karku połóż głowę na macie i pracuj samymi nogami!'
  },
  'ex-superman': {
    primary: ['lower_back', 'upper_back'],
    secondary: ['glutes', 'rear_delts'],
    feel: 'Mięśnie wzdłuż kręgosłupa (prostowniki) oraz ściągnięcie między łopatkami.'
  },

  // === FAZA 1: PUSH ===
  'ex-pushups-3pt': {
    primary: ['chest', 'triceps'],
    secondary: ['front_delts', 'abs', 'serratus'],
    feel: 'Klatka piersiowa, tył ramion (triceps) i przód barków przy sztywnym brzuchu.'
  },
  'ex-kb-floor-press': {
    primary: ['chest', 'triceps'],
    secondary: ['front_delts', 'obliques'],
    feel: 'Klatka i triceps pracującej ręki oraz skośne brzucha stabilizujące tułów przed skrętem.'
  },
  'ex-kb-z-press': {
    primary: ['front_delts', 'triceps'],
    secondary: ['abs', 'upper_back', 'lower_back'],
    feel: 'Barki i triceps oraz zaskakująco mocna praca brzucha utrzymującego proste plecy.'
  },
  'ex-kb-pullover': {
    primary: ['chest', 'upper_back'],
    secondary: ['abs', 'triceps'],
    feel: 'Rozciąganie i spięcie klatki + najszerszego (pod pachą) oraz mocny brzuch trzymający żebra w dole.'
  },
  'ex-kb-triceps': {
    primary: ['triceps'],
    secondary: ['abs'],
    feel: 'Wyraźne rozciągnięcie i pieczenie z tyłu obu ramion (głowa długa tricepsa).'
  },

  // === FAZA 1: PULL ===
  'ex-band-row': {
    primary: ['upper_back'],
    secondary: ['rear_delts', 'biceps'],
    feel: 'Środek pleców między łopatkami i najszerszy grzbietu przy przyciąganiu łokci w tył.'
  },
  'ex-band-pull-aparts': {
    primary: ['rear_delts', 'upper_back'],
    secondary: ['triceps'],
    feel: 'Pieczenie z tyłu barków i między łopatkami (równoległoboczne) — barki opuszczone daleko od uszu.'
  },
  'ex-kb-halo': {
    primary: ['front_delts', 'rear_delts'],
    secondary: ['upper_back', 'abs', 'triceps'],
    feel: 'Cała obręcz barkowa dookoła i sztywny core przy płynnym krążeniu wokół głowy.'
  },
  'ex-kb-biceps': {
    primary: ['biceps'],
    secondary: ['forearms'],
    feel: 'Przód ramion (biceps) i przedramiona — łokcie spokojnie przy tułowiu.'
  },

  // === FAZA 1: MOBILNOŚĆ ===
  'ex-open-book': {
    primary: ['upper_back', 'chest'],
    secondary: ['obliques'],
    feel: 'Przyjemne otwarcie klatki piersiowej i skręt w górnym (piersiowym) odcinku pleców.'
  },
  'ex-cat-cow': {
    primary: ['upper_back', 'lower_back'],
    secondary: ['abs'],
    feel: 'Płynne rozruszanie całego kręgosłupa segment po segmencie i odpuszczenie sztywności pleców.'
  },
  'ex-shoulder-dislocates': {
    primary: ['chest', 'front_delts'],
    secondary: ['upper_back', 'rear_delts'],
    feel: 'Łagodne rozciąganie przodu barków i klatki oraz swobodny ruch łopatek.'
  },
  'ex-hamstring-safe': {
    primary: ['hamstrings'],
    secondary: [],
    feel: 'Łagodne ciągnięcie w środkowej części TYŁU UDA — ZERO ciągnięcia pod kolanem ani w łydce!'
  },
  'ex-figure-4': {
    primary: ['glutes'],
    secondary: ['lower_back'],
    feel: 'Głębokie rozciąganie w środku pośladka (mięsień gruszkowaty) nogi leżącej u góry.'
  },
  'ex-sphinx': {
    primary: ['abs', 'lower_back'],
    secondary: ['chest', 'upper_back'],
    feel: 'Łagodny, przyjemny wyprost pleców i otwarcie przodu tułowia bez ucisku w lędźwiach.'
  },
  'ex-cobra': {
    primary: ['abs', 'chest'],
    secondary: ['lower_back', 'triceps'],
    feel: 'Otwarcie klatki piersiowej, rozciągnięcie mięśni brzucha i łagodna mobilizacja kręgosłupa.'
  },
  'ex-childs-pose': {
    primary: ['upper_back', 'lower_back'],
    secondary: ['glutes', 'front_delts'],
    feel: 'Głębokie wydłużenie całych pleców, barków i najszerszego grzbietu na spokojnym wydechu.'
  },

  // === KOMPLEMENTARNA BAZA v2.1: FAZA 1 ===
  'ex-c1-leg-hooklying-band-abd': {
    primary: ['glutes'],
    secondary: ['abs'],
    feel: 'Mocne pieczenie na zewnętrznej stronie obu pośladków podczas rozpychania kolan przeciw 4FIZJO.'
  },
  'ex-c1-leg-seated-hip-flex': {
    primary: ['hip_flexors'],
    secondary: ['quads', 'abs'],
    feel: 'Głęboka praca z przodu lewego biodra (zginacz biodra) i przodu uda przy unoszeniu kolana.'
  },
  'ex-c1-leg-side-hip-add': {
    primary: ['adductors'],
    secondary: ['obliques'],
    feel: 'Wewnętrzna strona dolnego uda od pachwiny aż do kolana.'
  },
  'ex-c1-leg-quadruped-fire-hydrant': {
    primary: ['glutes'],
    secondary: ['obliques', 'abs'],
    feel: 'Górno-boczna część lewego pośladka oraz brzuch pilnujący, żeby biodra nie skręcały się na bok.'
  },
  'ex-c1-leg-cross-seated-kb-calf': {
    primary: ['calves_foot'],
    secondary: [],
    feel: 'Głębokie pieczenie w dolnej części PRAWEJ łydki (mięsień płaszczkowaty) — lewa całkowicie luźna!'
  },
  'ex-c1-leg-cross-band-calf-press': {
    primary: ['calves_foot'],
    secondary: [],
    feel: 'Mocne spięcie w górnej części PRAWEJ łydki (brzuchaty) podczas wciskania gumy jak pedał gazu.'
  },
  'ex-c1-leg-cross-band-ham-curl': {
    primary: ['hamstrings'],
    secondary: ['calves_foot'],
    feel: 'Wyraźne spięcie z tyłu PRAWEGO uda przy uginaniu kolana pod krzesło.'
  },
  'ex-c1-leg-cross-sit-to-stand': {
    primary: ['quads', 'glutes'],
    secondary: ['abs'],
    feel: 'Przód uda i pośladek PRAWEJ nogi przy pełnej kontroli równowagi.'
  },
  'ex-c1-mcgill-curlup': {
    primary: ['abs'],
    secondary: ['obliques'],
    feel: 'Twardy pancerz całego brzucha (jak przed ciosem) — ZERO ciągnięcia w karku! Jeśli czujesz szyję: przyciśnij język do podniebienia i oprzyj głowę jedną dłonią.'
  },
  'ex-c1-bird-dog': {
    primary: ['lower_back', 'glutes', 'abs'],
    secondary: ['upper_back', 'rear_delts'],
    feel: 'Jednoczesna praca pośladka prostowanej nogi, mięśni pleców i głębokiego brzucha trzymającego równowagę.'
  },
  'ex-c1-band-woodchop': {
    primary: ['obliques', 'abs'],
    secondary: ['front_delts', 'upper_back'],
    feel: 'Mocne skrętne spięcie boków brzucha (skośne) — jak przy zamachu w badmintonie!'
  },
  'ex-c1-kb-bottoms-up-hold': {
    primary: ['forearms', 'rear_delts', 'obliques'],
    secondary: ['front_delts', 'abs'],
    feel: 'Żelazny chwyt przedramienia, głębokie mięśnie stabilizujące barku oraz przeciwny bok brzucha.'
  },
  'ex-c1-band-chest-press': {
    primary: ['chest', 'triceps'],
    secondary: ['front_delts', 'serratus'],
    feel: 'Mocne spięcie klatki piersiowej i tyłu ramion w końcówce wyprostu rąk.'
  },
  'ex-c1-serratus-punch': {
    primary: ['serratus'],
    secondary: ['chest', 'front_delts'],
    feel: 'Ciepłe pieczenie POD PACHĄ na bocznych żebrach (mięsień zębaty przedni) przy wypychaniu pięści w sufit.'
  },
  'ex-c1-band-triceps-pushdown': {
    primary: ['triceps'],
    secondary: ['abs'],
    feel: 'Czyste, mocne spięcie z tyłu ramion (triceps) na dole ruchu przy łokciach przyklejonych do żeber.'
  },
  'ex-c1-band-lat-pulldown': {
    primary: ['upper_back'],
    secondary: ['rear_delts', 'biceps'],
    feel: 'Szerokie mięśnie pod pachami i w dół pleców (najszerszy grzbietu) oraz dolna część łopatek.'
  },
  'ex-c1-band-face-pull': {
    primary: ['rear_delts', 'upper_back'],
    secondary: ['biceps'],
    feel: 'Tył barków i obszar między łopatkami (stożek rotatorów) — NIE górna część karku/kaptury!'
  },
  'ex-c1-mini-band-ext-rot': {
    primary: ['rear_delts'],
    secondary: ['upper_back'],
    feel: 'Bardzo konkretne, głębokie pieczenie z TYŁU BARKU (podgrzebieniowy / stożek rotatorów) — klucz pod badmintona!'
  },
  'ex-c1-seated-iyt-scapula': {
    primary: ['upper_back', 'rear_delts'],
    secondary: ['front_delts', 'lower_back'],
    feel: 'Pieczenie między łopatkami i pod dolnymi kątami łopatek (dolny/środkowy czworoboczny) — kark luźny.'
  },
  'ex-c1-leg-thomas-hip-flexor': {
    primary: ['hip_flexors'],
    secondary: ['quads'],
    feel: 'Przyjemne, głębokie otwarcie i rozciąganie z PRZODU BIODRA i górnej części uda zwisającej nogi.'
  },
  'ex-c1-leg-supine-hip-ir': {
    primary: ['glutes'],
    secondary: ['hip_flexors', 'adductors'],
    feel: 'Głęboko wewnątrz stawu biodrowego i z boku pośladka — poprawia luz biodra przed bieganiem.'
  },
  'ex-c1-seated-thoracic-ext': {
    primary: ['upper_back', 'chest'],
    secondary: [],
    feel: 'Otwarcie górnej części pleców (między łopatkami) i rozciągnięcie klatki — bez wyginania lędźwi.'
  },
  'ex-c1-mini-band-wall-slides': {
    primary: ['serratus', 'upper_back'],
    secondary: ['rear_delts', 'front_delts'],
    feel: 'Pieczenie POD PACHĄ na bocznych żebrach (zębaty przedni) i z tyłu barków — NIE w szyi/karku!'
  },
  'ex-c1-seated-wall-angels': {
    primary: ['upper_back', 'rear_delts'],
    secondary: ['chest', 'serratus'],
    feel: 'Praca mięśni między łopatkami i rozciąganie przodu klatki piersiowej przy utrzymywaniu rąk blisko ściany.'
  },

  // === FAZA 2 / 3 / 4 ===
  'ex-p2-ankle-pumps': {
    primary: ['calves_foot'],
    secondary: [],
    feel: 'Łagodna praca mięśni łydki i przodu goleni bez żadnego ciągnięcia ścięgna powyżej 0°.'
  },
  'ex-p2-iso-calf': {
    primary: ['calves_foot'],
    secondary: [],
    feel: 'Równe, spokojne napięcie głębokiej części łydki (płaszczkowaty) bez bólu ścięgna.'
  },
  'ex-p2-seated-heel-raise': {
    primary: ['calves_foot'],
    secondary: [],
    feel: 'Dolna część łydki (płaszczkowaty) podczas kontrolowanego unoszenia pięt.'
  },
  'ex-p2-double-bridge': {
    primary: ['glutes', 'hamstrings'],
    secondary: ['abs', 'lower_back'],
    feel: 'Równomierne spięcie obu pośladków i tyłu ud u góry ruchu.'
  },
  'ex-p3-seated-kb-calf': {
    primary: ['calves_foot'],
    secondary: [],
    feel: 'Mocna praca mięśnia płaszczkowatego (dolna część łydki) przy wolnym opuszczaniu.'
  },
  'ex-p3-standing-calf': {
    primary: ['calves_foot'],
    secondary: [],
    feel: 'Cała łydka (brzuchaty i płaszczkowaty) symetrycznie po obu stronach.'
  },
  'ex-p3-goblet-squat': {
    primary: ['quads', 'glutes'],
    secondary: ['abs', 'upper_back'],
    feel: 'Przód ud, pośladki oraz mocny brzuch trzymający pionową sylwetkę.'
  },
  'ex-p3-kb-deadlift': {
    primary: ['glutes', 'hamstrings', 'lower_back'],
    secondary: ['abs', 'upper_back', 'forearms'],
    feel: 'Tył ud, pośladki i proste plecy przy wypychaniu bioder w tył i w przód.'
  },
  'ex-p4-single-calf': {
    primary: ['calves_foot'],
    secondary: [],
    feel: 'Intensywna praca mięśnia brzuchatego i płaszczkowatego lewej łydki w wolnym opuszczaniu.'
  },
  'ex-p4-kb-swing': {
    primary: ['glutes', 'hamstrings'],
    secondary: ['abs', 'lower_back', 'forearms'],
    feel: 'Dynamiczny strzał z pośladków i tyłu ud przy sztywnym brzuchu na górze.'
  },
  'ex-p4-farmers-walk': {
    primary: ['forearms', 'obliques', 'upper_back'],
    secondary: ['abs', 'glutes', 'calves_foot'],
    feel: 'Chwyt, górne plecy (barki ściągnięte w dół) i boki brzucha utrzymujące pion tułowia.'
  },
  'ex-c2-towel-scrunches': {
    primary: ['calves_foot'],
    secondary: [],
    feel: 'Drobne mięśnie na podeszwie stopy (łuk stopy) podczas zwijania ręcznika palcami.'
  },
  'ex-c2-short-foot': {
    primary: ['calves_foot'],
    secondary: [],
    feel: 'Głębokie napięcie pod łukiem stopy (sklepienie stopy) BEZ podkurczania palców.'
  },
  'ex-c2-toe-yoga': {
    primary: ['calves_foot'],
    secondary: [],
    feel: 'Precyzyjna kontrola mięśni śródstopia i palucha — buduje fundament równowagi.'
  },
  'ex-c2-band-plantarflexion': {
    primary: ['calves_foot'],
    secondary: [],
    feel: 'Łagodna praca łydki podczas pchania stopy w dół (z powrotem maksymalnie do 0°).'
  },
  'ex-c2-band-inversion-eversion': {
    primary: ['calves_foot'],
    secondary: [],
    feel: 'Mięśnie stabilizujące bok i wnętrze goleni/kostki (strzałkowe i piszczelowy tylny).'
  },
  'ex-c2-weight-shifts': {
    primary: ['glutes', 'quads', 'calves_foot'],
    secondary: ['abs'],
    feel: 'Równomierne czucie podparcia pod całą stopą i aktywacja pośladków w staniu.'
  },
  'ex-c2-box-squat-chair': {
    primary: ['quads', 'glutes'],
    secondary: ['abs'],
    feel: 'Przód ud i pośladki równomiernie na obu nogach przy pionowych goleniach.'
  },
  'ex-c2-banded-glute-bridge': {
    primary: ['glutes'],
    secondary: ['hamstrings', 'abs'],
    feel: 'Całe pośladki (wielki i średni) mocno dopięte przy jednoczesnym rozpychaniu kolan w 4FIZJO.'
  },
  'ex-c2-semi-tandem-balance': {
    primary: ['calves_foot', 'glutes'],
    secondary: ['abs', 'obliques'],
    feel: 'Mikro-korekty w stopie, kostce i bokach bioder utrzymujące ciało w pionie.'
  },
  'ex-c2-wall-hip-hinge': {
    primary: ['hamstrings', 'glutes'],
    secondary: ['abs', 'lower_back'],
    feel: 'Rozciąganie tyłu ud przy cofaniu bioder do ściany i mocne dopięcie pośladków w pionie.'
  },
  'ex-c2-standing-band-press': {
    primary: ['chest', 'triceps', 'obliques'],
    secondary: ['front_delts', 'abs'],
    feel: 'Klatka, triceps i skośne brzucha hamujące skręt tułowia przy wyciskaniu jednorącz.'
  },
  'ex-c2-gait-heel-toe': {
    primary: ['calves_foot', 'glutes'],
    secondary: ['quads'],
    feel: 'Płynne, symetryczne przetoczenie stopy od pięty przez śródstopie na palce bez utykania.'
  }
};

export function getExerciseMuscles(ex) {
  if (ex && EXERCISE_MUSCLES[ex.id]) return EXERCISE_MUSCLES[ex.id];
  const cat = ex?.category || 'core';
  if (cat === 'upper_push') return { primary: ['chest', 'triceps'], secondary: ['front_delts'], feel: 'Klatka piersiowa, triceps i przód barków.' };
  if (cat === 'upper_pull') return { primary: ['upper_back', 'rear_delts'], secondary: ['biceps'], feel: 'Plecy między łopatkami i tył barków.' };
  if (cat === 'rehab_leg') return { primary: ['quads', 'glutes'], secondary: ['hamstrings'], feel: 'Mięśnie uda i pośladka — bez bólu ścięgna Achillesa.' };
  if (cat === 'mobility') return { primary: ['upper_back', 'glutes'], secondary: ['lower_back'], feel: 'Łagodne rozluźnienie i zwiększenie zakresu ruchu bez bólu.' };
  return { primary: ['abs', 'obliques'], secondary: ['lower_back'], feel: 'Głębokie mięśnie brzucha (Core) stabilizujące kręgosłup.' };
}
