// Baza ćwiczeń dopasowana do rehabilitacji po szyciu ścięgna Achillesa (14.11.2026)
// Profil: 54 lata, 191 cm, sprzęt: regulowany kettlebell 8–20 kg, gumy oporowe, karimata.
// Faza 1 (domyślnie aktywna): but ortopedyczny, ZERO obciążania lewej stopy i ZERO rozciągania Achillesa.
// Fazy 2–4 (domyślnie nieaktywne): do włączenia po badaniu USG i zgodzie lekarza / fizjoterapeuty.

export const CATEGORIES = {
  rehab_leg: { id: 'rehab_leg', label: 'Lewa Noga / Rehab', short: 'Noga', stat: 'REC', color: '#10B981' },
  core:      { id: 'core',      label: 'Core (Brzuch i Plecy)', short: 'Core', stat: 'VIT', color: '#38BDF8' },
  upper_push:{ id: 'upper_push',label: 'Klatka i Ramiona (Push)', short: 'Push', stat: 'STR', color: '#F59E0B' },
  upper_pull:{ id: 'upper_pull',label: 'Plecy i Barki (Pull)', short: 'Pull', stat: 'STR', color: '#FB923C' },
  mobility:  { id: 'mobility',  label: 'Mobilność i Rozciąganie', short: 'Mobilność', stat: 'AGI', color: '#A78BFA' }
};

export const PHASES = {
  1: { id: 1, name: 'Faza 1: Odrdzewianie (But, bez obciążania)', short: 'Faza 1 • But NWB', badgeColor: '#10B981' },
  2: { id: 2, name: 'Faza 2: Wczesna Rehabilitacja (Po zgodzie lekarza)', short: 'Faza 2 • Wczesna', badgeColor: '#38BDF8' },
  3: { id: 3, name: 'Faza 3: Powrót do Obciążania (Bez buta)', short: 'Faza 3 • Obciążanie', badgeColor: '#F59E0B' },
  4: { id: 4, name: 'Faza 4: Pełna Moc (Powrót do sportu)', short: 'Faza 4 • Pełna moc', badgeColor: '#F43F5E' }
};

export const EQUIPMENT = {
  mat:   'Karimata',
  kb:    'Kettlebell (8–20 kg)',
  band:  'Gumy oporowe',
  chair: 'Krzesło / Kanapa',
  none:  'Masa ciała'
};

export const DEFAULT_EXERCISES = [
  // =========================================================================
  // FAZA 1 — LEWA NOGA / REHABILITACJA (ZERO obciążania stopy i ścięgna!)
  // =========================================================================
  {
    id: 'ex-quad-sets',
    name: 'Izometria Czworogłowego (Quad Sets)',
    category: 'rehab_leg',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'reps', // każde powtórzenie to 5 sek mocnego napięcia
    defaultSets: 3,
    defaultReps: 10,
    defaultHoldSec: 5,
    defaultRelaxSec: 3,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 45,
    unitNote: 'powt. (5s napięcia)',
    safetyNote: 'BEZPIECZNE W BUCIE. Zero ruchu w stawie skokowym — napinasz wyłącznie mięsień uda lewej nogi.',
    instructions: 'Leżąc na plecach na karimacie, podłóż zwinięty ręcznik pod lewe kolano. Wciśnij tylną stronę kolana w ręcznik, mocno napnij czworogłowy uda na 5 sekund i rozluźnij. Stopa w bucie pozostaje nieruchoma.'
  },
  {
    id: 'ex-slr-left',
    name: 'Unoszenie Prostej Nogi (Lewa — SLR)',
    category: 'rehab_leg',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 12,
    defaultHoldSec: 2,
    defaultRelaxSec: 3,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 60,
    unitNote: 'powt.',
    safetyNote: 'BEZPIECZNE W BUCIE. Ciężar buta działa jak naturalny obciążnik dla uda — pilnuj, by kolano było zablokowane i proste.',
    instructions: 'Leżąc na plecach, ugnij prawą nogę (stopa na macie) dla ochrony lędźwi. Napnij lewe udo i powoli unoś prostą lewą nogę na wysokość 30–40 cm, zatrzymaj na 1 s i powoli opuść.'
  },
  {
    id: 'ex-side-hip-abd',
    name: 'Unoszenie Nogi na Boku (Pośladek Średni)',
    category: 'rehab_leg',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 12,
    defaultHoldSec: 1,
    defaultRelaxSec: 2,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 45,
    unitNote: 'powt. (lewa)',
    safetyNote: 'BEZPIECZNE W BUCIE. Zapobiega zanikowi mięśni pośladkowych i stabilizuje miednicę przed powrotem do chodzenia.',
    instructions: 'Połóż się na prawym boku (dolna noga lekko ugięta dla równowagi). Lewą, prostą nogę unoś powoli w górę lekko za linią biodra (ok. 30–40°), bez przekręcania bioder do tyłu.'
  },
  {
    id: 'ex-clamshells',
    name: 'Małża z Gumą (Clamshells)',
    category: 'rehab_leg',
    phase: 1,
    active: true,
    equipment: ['mat', 'band'],
    type: 'reps',
    bilateralReps: true,
    defaultSets: 3,
    defaultReps: 15,
    defaultHoldSec: 2,
    defaultRelaxSec: 2,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 45,
    unitNote: 'powt. / str.',
    safetyNote: 'BEZPIECZNE W BUCIE. Guma założona NAD kolanami — zero nacisku na łydkę i ścięgno. Bez gumy (lub gdy pęknie) rób wolniej z 3s zatrzymaniem u góry!',
    instructions: 'Załóż gumę nad kolana (albo ćwicz bez gumy w wolnym tempie). Leżąc na boku z kolanami ugiętymi pod kątem 90°, otwieraj górne kolano jak muszlę, utrzymując biodra nieruchomo. Zatrzymaj na 1–3 s w górze. Zrób obie strony!'
  },
  {
    id: 'ex-band-knee-ext',
    name: 'Wyprost Kolana z Gumą w Siadzie (Lewa)',
    category: 'rehab_leg',
    phase: 1,
    active: true,
    equipment: ['band', 'chair'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 12,
    defaultHoldSec: 2,
    defaultRelaxSec: 3,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 60,
    unitNote: 'powt. (lewa)',
    safetyNote: 'UWAGA NA ZACZEP: Gumę załóż na goleń (na przednią część skorupy buta / pod kolanem), NIGDY bezpośrednio na piętę lub ścięgno.',
    instructions: 'Usiądź wysoko na krześle. Zaczep gumę o tylną nogę krzesła i o goleń lewej nogi. Powoli prostuj lewe kolano do pełnego wyprostu, przytrzymaj 2 s w górze, powoli wróć. Bezpośrednio odbudowuje ubytek czworogłowego!'
  },
  {
    id: 'ex-prone-hip-ext',
    name: 'Wyprost Biodra Leżąc na Brzuchu (Lewa)',
    category: 'rehab_leg',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 10,
    defaultHoldSec: 2,
    defaultRelaxSec: 2,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 60,
    unitNote: 'powt. (lewa)',
    safetyNote: 'Podłóż zwinięty ręcznik lub poduszkę pod lewą goleń, by przód buta nie wyginał stopy na macie.',
    instructions: 'Leżąc na brzuchu z głową opartą na dłoniach, napnij lewy pośladek i delikatnie unieś lewe udo o 5–10 cm nad matę bez wyginania odcinka lędźwiowego. Przytrzymaj 2 s i opuść.'
  },
  {
    id: 'ex-adductor-squeeze',
    name: 'Ściskanie Poduszki Kolanami (Przywodziciele)',
    category: 'rehab_leg',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'time',
    defaultSets: 3,
    defaultReps: 0,
    defaultDurationSec: 30,
    defaultWeightKg: 0,
    defaultRestSec: 45,
    unitNote: 'sek.',
    safetyNote: 'BEZPIECZNE W BUCIE. Lewą stopę możesz oprzeć łydką na niskiej poduszce lub kanapie, by nie obciążać stopy.',
    instructions: 'Leżąc na plecach z kolanami ugiętymi, włóż złożoną poduszkę lub zwiniętą matę między kolana. Ściskaj ją równomiernie na 70–80% siły przez wyznaczony czas, oddychając spokojnie.'
  },
  {
    id: 'ex-cross-glute-bridge',
    name: 'Mostek na Prawej Nodze (Cross-Education)',
    category: 'rehab_leg',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 10,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 60,
    unitNote: 'powt. (prawa)',
    safetyNote: 'LEWA STOPA W POWIETRZU! Efekt cross-education (przeniesienie nerwowe) udowodniono naukowo — trening zdrowej nogi hamuje zanik mięśni w nodze unieruchomionej.',
    instructions: 'Leżąc na plecach, prawa stopa mocno na macie, lewa noga uniesiona w górę (lub kolano przyciągnięte lekko w stronę klatki). Wypchnij biodra w górę z prawego pośladka, zatrzymaj 2 s u góry i opuść.'
  },

  // =========================================================================
  // FAZA 1 — CORE (BRZUCH I PLECY — priorytet dla 191 cm!)
  // =========================================================================
  {
    id: 'ex-dead-bug',
    name: 'Martwy Robak (Dead Bug)',
    category: 'core',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 10,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 60,
    unitNote: 'powt. (łącznie)',
    safetyNote: 'ZŁOTY STANDARD dla wzrostu 191 cm i słabszego brzucha. Zero obciążenia stopy. Jeśli ciężar buta odrywa lędźwia od maty, prostuj lewą nogę tylko do połowy zakresu!',
    instructions: 'Leżąc na plecach, wciśnij lędźwia w karimatę (zero przerwy pod plecami). Ręce prosto w sufit, kolana ugięte 90° w powietrzu. Na wydechu powoli prostuj prawą rękę za głowę i lewą nogę przed siebie — wróć i zmień stronę.'
  },
  {
    id: 'ex-plank-3pt',
    name: 'Deska Klasyczna (Plank w Bucie Orto)',
    category: 'core',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'time',
    defaultSets: 3,
    defaultReps: 0,
    defaultDurationSec: 35,
    defaultWeightKg: 0,
    defaultRestSec: 75,
    unitNote: 'sek.',
    safetyNote: 'UWAGA NA ŚCIĘGNO: Większość ciężaru utrzymuj na prawej (zdrowej) nodze, a sztywną podeszwę buta ortopedycznego traktuj jako lekkie podparcie stabilizujące. Nie dociskaj mocno palcami lewej stopy wewnątrz buta — jeśli poczujesz napięcie w łydce/ścięgnie, unieś lekko lewą nogę lub zejdź na kolana.',
    instructions: 'Wejdź w deskę na przedramionach (łokcie pod barkami), napnij mocno brzuch i pośladki (podwiń miednicę). Ciężar głównie na prawej stopie, but ortopedyczny stabilnie oparty na podeszwie. Pilnuj, by przy 191 cm lędźwia nie zapadały się w dół.'
  },
  {
    id: 'ex-plank-shoulder-taps',
    name: 'Dotykanie Barków w Podporze (Shoulder Taps)',
    category: 'core',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 12,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 60,
    unitNote: 'powt. (łącznie)',
    safetyNote: 'OPARCIE NA BUCIE: Rozstaw stopy szerzej dla stabilności; ciężar głównie na prawej nodze, podeszwa buta orto tylko stabilizuje bez napinania łydki.',
    instructions: 'Wejdź w wysoki podpór jak do pompek. Z mocno spiętym brzuchem i nieruchomymi biodrami odrywaj na zmianę prawą dłoń do lewego barku i lewą do prawego. Świetne urozmaicenie klasycznej deski na antyrotację core i barki!'
  },
  {
    id: 'ex-side-plank-knees',
    name: 'Deska Bokiem z Kolan (Side Plank)',
    category: 'core',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'time',
    defaultSets: 3,
    defaultReps: 0,
    defaultDurationSec: 25,
    defaultWeightKg: 0,
    defaultRestSec: 45,
    unitNote: 'sek. / str.',
    safetyNote: 'BEZPIECZNE W BUCIE. Podpierasz się na przedramieniu i kolanach — stopy wiszą swobodnie z tyłu bez żadnego obciążenia.',
    instructions: 'Połóż się na boku, łokieć pod barkiem, kolana ugięte pod 90° w linii z tułowiem. Unieś biodra w górę tworząc prostą linię od głowy do kolan. Zrób obie strony — świetne na skośne brzucha i ochronę kręgosłupa.'
  },
  {
    id: 'ex-pallof-press',
    name: 'Pallof Press z Gumą w Siadzie',
    category: 'core',
    phase: 1,
    active: true,
    equipment: ['band', 'chair'],
    type: 'reps',
    bilateralReps: true,
    defaultSets: 3,
    defaultReps: 10,
    defaultHoldSec: 2,
    defaultRelaxSec: 2,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 60,
    unitNote: 'powt. / str.',
    safetyNote: 'BEZPIECZNE W BUCIE. Wykonywane na siedząco — genialna antyrotacja głębokich mięśni brzucha bez zginania kręgosłupa.',
    instructions: 'Zaczep gumę na wysokości klatki (klamka/słupek). Usiądź bokiem do zaczepu z napiętą gumą przy mostku. Wyprostuj ręce przed siebie i utrzymaj 2 sekundy nie pozwalając, by guma skręciła Twój tułów. Zmień bok.'
  },
  {
    id: 'ex-hollow-bent',
    name: 'Hollow Body (Ugięte Kolana)',
    category: 'core',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'time',
    defaultSets: 3,
    defaultReps: 0,
    defaultDurationSec: 20,
    defaultWeightKg: 0,
    defaultRestSec: 60,
    unitNote: 'sek.',
    safetyNote: 'BEZPIECZNE W BUCIE. Wzmacnia przednią taśmę brzucha bez obciążania szyi i stóp.',
    instructions: 'Leżąc na plecach, przyklej odcinek lędźwiowy do maty. Unieś łopatki kilka cm nad matę, ręce wyciągnij wzdłuż tułowia (lub za głowę dla utrudnienia), kolana ugięte w górze. Trzymaj spięty brzuch.'
  },
  {
    id: 'ex-superman',
    name: 'Superman Górą (Prostowniki Pleców)',
    category: 'core',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 10,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 60,
    unitNote: 'powt.',
    safetyNote: 'Podłóż poduszkę pod lewą goleń, by lewa stopa/but leżała luźno. Unosisz TYLKO klatkę i ręce (nogi zostają na macie).',
    instructions: 'Leżąc na brzuchu, wyciągnij ręce przed siebie (lub w literę Y/W). Ściągnij łopatki, unieś delikatnie klatkę piersiową i ręce nad matę, zatrzymaj na 2 sekundy i spokojnie opuść.'
  },

  // =========================================================================
  // FAZA 1 — KLATKA I RAMIONA (PUSH — z KB 8–20 kg i masą ciała)
  // =========================================================================
  {
    id: 'ex-pushups-3pt',
    name: 'Pompki Klasyczne (w Bucie Orto)',
    category: 'upper_push',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 12,
    defaultSetTargets: [15, 10, 10], // dokładnie obecny poziom użytkownika!
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 90,
    unitNote: 'powt.',
    safetyNote: 'OPARCIE NA BUCIE: Ciężar przenoś głównie na prawą zdrową nogę, a podeszwę buta ortopedycznego używaj tylko do lekkiej stabilizacji — pilnuj, by stopa w środku buta była rozluźniona (bez odruchowego napinania łydki). Jeśli zmęczenie psuje pozycję lędźwi albo poczujesz ścięgno, unieś lewą nogę lub przejdź na kolana.',
    instructions: 'Dłonie nieco szerzej niż barki, ciało w sztywnej linii (brzuch i pośladki spięte). Stabilne podparcie na prawej stopie i podeszwie buta ortopedycznego. Zejdź klatką nisko z kontrolą, łokcie pod kątem ok. 45° od tułowia, wyciśnij dynamicznie w górę.'
  },
  {
    id: 'ex-kb-floor-press',
    name: 'Wyciskanie Kettlebella Leżąc (KB Floor Press)',
    category: 'upper_push',
    phase: 1,
    active: true,
    equipment: ['mat', 'kb'],
    type: 'weight_reps',
    bilateralReps: true,
    defaultSets: 3,
    defaultReps: 10,
    defaultDurationSec: 0,
    defaultWeightKg: 12,
    defaultRestSec: 75,
    unitNote: 'powt. / rękę',
    safetyNote: 'SUPER BEZPIECZNE. Leżysz na plecach (zero nacisku na lewą stopę). Podnoś KB z podłogi oburącz przetaczając się na bok, żeby chronić bark!',
    instructions: 'Leżąc na macie (prawa noga ugięta, lewa prosta w bucie), trzymaj KB w pozycji rack. Wyciskaj jednorącz prosto w górę, opuszczaj aż triceps delikatnie dotknie maty, pauza 1 s i w górę. Jednorącz mocno pracuje też core!'
  },
  {
    id: 'ex-kb-z-press',
    name: 'Wyciskanie Kettlebella Siedząc (Z-Press)',
    category: 'upper_push',
    phase: 1,
    active: true,
    equipment: ['mat', 'kb'],
    type: 'weight_reps',
    bilateralReps: true,
    defaultSets: 3,
    defaultReps: 8,
    defaultDurationSec: 0,
    defaultWeightKg: 8,
    defaultRestSec: 90,
    unitNote: 'powt. / rękę',
    safetyNote: 'Zacznij od 8 kg! Z-Press jest zaskakująco wymagający dla brzucha i prostowników przy 191 cm wzrostu. Lewa noga leży swobodnie na macie.',
    instructions: 'Usiądź na karimacie z wyprostowanymi nogami w lekkim rozkroku (możesz usiąść na złożonym kocu, jeśli ciągną dwugłowe). Wyprostuj plecy, napnij brzuch i wyciskaj KB jednorącz pionowo nad głowę bez odchylania tułowia.'
  },
  {
    id: 'ex-kb-pullover',
    name: 'KB Pullover Leżąc na Macie',
    category: 'upper_push',
    phase: 1,
    active: true,
    equipment: ['mat', 'kb'],
    type: 'weight_reps',
    defaultSets: 3,
    defaultReps: 10,
    defaultDurationSec: 0,
    defaultWeightKg: 8,
    defaultRestSec: 75,
    unitNote: 'powt.',
    safetyNote: 'BEZPIECZNE W BUCIE. Nie odrywaj lędźwi od maty przy przenoszeniu KB za głowę — to genialny trening klatki, najszerszego i brzucha naraz.',
    instructions: 'Leżąc na plecach (prawa stopa na macie, lewa noga wyprostowana), chwyć KB oburącz za boki uchwytu (za "rogi"). Na lekko ugiętych łokciach przenoś ciężar powoli za głowę aż poczujesz rozciąganie klatki i mocną pracę brzucha, potem wróć nad klatkę.'
  },
  {
    id: 'ex-kb-triceps',
    name: 'Wyprost Ramion nad Głową z KB (Triceps)',
    category: 'upper_push',
    phase: 1,
    active: true,
    equipment: ['kb', 'chair'],
    type: 'weight_reps',
    defaultSets: 3,
    defaultReps: 12,
    defaultDurationSec: 0,
    defaultWeightKg: 8,
    defaultRestSec: 60,
    unitNote: 'powt.',
    safetyNote: 'Wykonywane siedząc na krześle — pełna stabilność, zero obciążania stopy.',
    instructions: 'Siedząc prosto na krześle, chwyć kettlebell oburącz za boki uchwytu nad głową. Zginając tylko łokcie (trzymaj je blisko głowy), opuść ciężar za głowę i wyprostuj ramiona napinając tricepsy.'
  },

  // =========================================================================
  // FAZA 1 — PLECY I BARKI (PULL — przeciwwaga do pompek!)
  // =========================================================================
  {
    id: 'ex-band-row',
    name: 'Wiosłowanie Gumą w Siadzie (Seated Row)',
    category: 'upper_pull',
    phase: 1,
    active: true,
    equipment: ['mat', 'band'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 15,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 60,
    unitNote: 'powt.',
    safetyNote: 'WAŻNE: Zaczep gumę TYLKO o PRAWĄ (zdrową) stopę lub o stabilny mebel/klamkę! Nigdy nie zahaczaj gumy o lewą stopę!',
    instructions: 'Usiądź prosto na karimacie. Zaczep gumę o prawą stopę (lub stały punkt z przodu). Przyciągaj dłonie w stronę dolnych żeber, mocno ściągając łopatki na 1–2 sekundy. Kontrolowany powrót.'
  },
  {
    id: 'ex-band-pull-aparts',
    name: 'Rozciąganie Gumy przed Klatką (Pull-Aparts)',
    category: 'upper_pull',
    phase: 1,
    active: true,
    equipment: ['band'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 15,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 45,
    unitNote: 'powt.',
    safetyNote: 'BEZPIECZNE W SIADZIE. Kluczowe dla zdrowia barków po 50-tce i równoważenia dużej liczby pompek.',
    instructions: 'Siedząc prosto, chwyć gumę przed sobą na wyprostowanych rękach na szerokość barków. Rozciągnij gumę na boki aż dotknie klatki piersiowej, łącząc łopatki. Nie unoś barków do uszu.'
  },
  {
    id: 'ex-kb-halo',
    name: 'Kettlebell Halo (Krążenia w Siadzie)',
    category: 'upper_pull',
    phase: 1,
    active: true,
    equipment: ['kb', 'chair'],
    type: 'weight_reps',
    bilateralReps: true,
    defaultSets: 3,
    defaultReps: 8,
    defaultDurationSec: 0,
    defaultWeightKg: 8,
    defaultRestSec: 60,
    unitNote: 'powt. / stronę',
    safetyNote: 'Siedząc na krześle lub na karimacie — zero obciążenia stopy. Świetnie otwiera barki i buduje siłę ramion oraz core.',
    instructions: 'Chwyć KB dnem do góry za uchwyt na wysokości brody. Wykonuj powolne, kontrolowane krążenia wokół głowy (jak aureola), trzymając brzuch sztywno. Zrób 8 w prawo i 8 w lewo.'
  },
  {
    id: 'ex-kb-biceps',
    name: 'Uginanie Ramion z KB / Gumą (Biceps Siedząc)',
    category: 'upper_pull',
    phase: 1,
    active: true,
    equipment: ['kb', 'chair'],
    type: 'weight_reps',
    defaultSets: 3,
    defaultReps: 12,
    defaultDurationSec: 0,
    defaultWeightKg: 8,
    defaultRestSec: 60,
    unitNote: 'powt.',
    safetyNote: 'Siedząc na krześle — pełna izolacja ramion bez angażowania nóg.',
    instructions: 'Usiądź na krześle z wyprostowanymi plecami. Trzymaj KB oburącz za boki uchwytu (lub użyj gumy pod prawą stopą). Uginaj ramiona z kontrolą, zatrzymaj na 1 s u góry, powoli opuszczaj (3 sekundy w dół).'
  },

  // =========================================================================
  // FAZA 1 — MOBILNOŚĆ I ROZCIĄGANIE (Bezpieczne dla buta i ścięgna!)
  // =========================================================================
  {
    id: 'ex-open-book',
    name: 'Otwieranie Książki (Rotacja Piersiowa)',
    category: 'mobility',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'reps',
    defaultSets: 2,
    defaultReps: 8,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 30,
    unitNote: 'powt. / str.',
    safetyNote: 'BEZPIECZNE W BUCIE. Natychmiastowa ulga dla sztywnych pleców i klatki po okresie bezruchu i chodzeniu o kulach.',
    instructions: 'Połóż się na boku z kolanami ugiętymi i złożonymi na sobie (możesz włożyć poduszkę między kolana). Ręce wyciągnięte przed siebie. Powoli otwieraj górną rękę łukiem na drugą stronę, wodząc za nią wzrokiem. Wydech w maksymalnym otwarciu.'
  },
  {
    id: 'ex-cat-cow',
    name: 'Koci Grzbiet (Cat-Cow — Kolana na Macie)',
    category: 'mobility',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'reps',
    defaultSets: 2,
    defaultReps: 10,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 30,
    unitNote: 'powt.',
    safetyNote: 'WAŻNE: Podłóż grubą poduszkę / zwinięty koc pod lewe kolano i goleń, żeby lewy but wisiał swobodnie bez nacisku palców o podłogę!',
    instructions: 'W klęku podpartym (dłonie pod barkami, kolana pod biodrami) na wydechu zaokrąglij kręgosłup jak kot, chowając brodę; na wdechu delikatnie opuść brzuch i unieś wzrok. Ruch powolny i płynny.'
  },
  {
    id: 'ex-shoulder-dislocates',
    name: 'Przenoszenie Gumy nad Głową (Barki)',
    category: 'mobility',
    phase: 1,
    active: true,
    equipment: ['band'],
    type: 'reps',
    defaultSets: 2,
    defaultReps: 10,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 30,
    unitNote: 'powt.',
    safetyNote: 'Wykonywane siedząc — otwiera klatkę i zwiększa ruchomość obręczy barkowej.',
    instructions: 'Usiądź prosto, chwyć lekką gumę bardzo szeroko przed sobą. Trzymając proste łokcie, przenieś gumę płynnym łukiem nad głowę za plecy i z powrotem. Nie wyginaj nadmiernie lędźwi.'
  },
  {
    id: 'ex-hamstring-safe',
    name: 'Rozciąganie Tyłu Uda (Guma za Udo — BEZ Stopy!)',
    category: 'mobility',
    phase: 1,
    active: true,
    equipment: ['mat', 'band'],
    type: 'time',
    defaultSets: 2,
    defaultReps: 0,
    defaultDurationSec: 30,
    defaultWeightKg: 0,
    defaultRestSec: 20,
    unitNote: 'sek. / str.',
    safetyNote: 'KRYTYCZNE DLA ACHILLESA: Na lewej nodze guma idzie ZAWSZE za udo (pod kolano), NIGDY za stopę! Nie wolno zginać grzbietowo lewej stopy ani rozciągać łydki w tej fazie.',
    instructions: 'Leżąc na plecach, przełóż gumę (lub ręcznik) pod tylną stroną uda, lekko ugnij kolano i delikatnie przyciągaj nogę w stronę klatki aż poczujesz łagodne rozciąganie w tylnej części uda (nie za kolanem i nie w łydce!).'
  },
  {
    id: 'ex-figure-4',
    name: 'Rozciąganie Pośladka (Figure-4 Leżąc)',
    category: 'mobility',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'time',
    defaultSets: 2,
    defaultReps: 0,
    defaultDurationSec: 30,
    defaultWeightKg: 0,
    defaultRestSec: 20,
    unitNote: 'sek. / str.',
    safetyNote: 'UWAGA NA BUT (LEWA NOGA U GÓRY): Rób obie strony w każdej serii. Gdy lewa noga w bucie leży u góry na prawym udzie, opieraj goleń POWYŻEJ skorupy buta i nie ciągnij na siłę — jeśli czujesz nacisk na okolice buta/ścięgna, zmniejsz zakres lub przełącz światełko na 🟠.',
    instructions: 'Leżąc na plecach, oprzyj goleń jednej nogi na udzie drugiej (tworząc cyfrę 4). Chwyć dłońmi (lub ręcznikiem) za udo dolnej nogi i delikatnie przyciągnij do klatki. W jednej serii zrób 30s na prawą i 30s na lewą stronę.'
  },
  {
    id: 'ex-sphinx',
    name: 'Sfinks (Sphinx Pose)',
    aliases: 'sfinks sfinksa pozycja sfinksa plecy rozciaganie',
    category: 'mobility',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'time',
    defaultSets: 2,
    defaultReps: 0,
    defaultDurationSec: 40,
    defaultWeightKg: 0,
    defaultRestSec: 20,
    unitNote: 'sek.',
    safetyNote: 'BEZPIECZNE W BUCIE. Podłóż zwinięty ręcznik lub poduszkę pod lewą goleń, żeby but leżał luźno bez wyginania palców. Zero nacisku na ścięgno.',
    instructions: 'Leżąc na brzuchu, podeprzyj się na przedramionach (łokcie dokładnie pod barkami). Opuść barki daleko od uszu, otwórz delikatnie klatkę piersiową i oddychaj głęboko przeponą. Znakomicie rozgrzewa kręgosłup przed ćwiczeniami siłowymi!'
  },
  {
    id: 'ex-cobra',
    name: 'Kobra (Cobra Stretch)',
    aliases: 'kobra kobry pozycja kobry plecy rozciaganie',
    category: 'mobility',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'time',
    defaultSets: 2,
    defaultReps: 0,
    defaultDurationSec: 30,
    defaultWeightKg: 0,
    defaultRestSec: 25,
    unitNote: 'sek.',
    safetyNote: 'BEZPIECZNE W BUCIE. Podłóż poduszkę pod lewą goleń. Biodra zostają na macie — nie prostuj łokci na siłę, jeśli poczujesz ucisk w lędźwiach.',
    instructions: 'Leżąc na brzuchu, ustaw dłonie na wysokości klatki piersiowej. Na wdechu powoli unieś klatkę w górę, prostując łokcie tylko do komfortowego zakresu (biodra przyklejone do maty). Ściągnij łopatki i oddychaj spokojnie.'
  },
  {
    id: 'ex-childs-pose',
    name: 'Pozycja Dziecka (Child\'s Pose — w Bucie)',
    aliases: 'dziecko dziecka pozycja dziecka childs pose rozciaganie plecy',
    category: 'mobility',
    phase: 1,
    active: true,
    equipment: ['mat'],
    type: 'time',
    defaultSets: 1,
    defaultReps: 0,
    defaultDurationSec: 90,
    defaultWeightKg: 0,
    defaultRestSec: 20,
    unitNote: 'sek.',
    safetyNote: 'WAŻNA MODYFIKACJA W BUCIE: Włóż grubą poduszkę / zwinięty koc między uda a łydki (lub wysuń lewą goleń bokiem), żeby NIE siadać ciężarem na pięcie w bucie i NIE naciskać na ścięgno Achillesa!',
    instructions: 'Z klęku (z poduszką pod pośladkami i miękkim podparciem pod lewą golenią) cofnij powoli biodra w tył, wyciągnij ręce daleko przed siebie na macie i oprzyj czoło. Jedna długa, spokojna seria 90 sekund głębokiego rozluźnienia pleców i barków!'
  },

  // =========================================================================
  // FAZA 2 — WCZESNA REHABILITACJA (DOMYŚLNIE NIEAKTYWNE — PO ZGODZIE LEKARZA!)
  // =========================================================================
  {
    id: 'ex-p2-ankle-pumps',
    name: 'Delikatne Zgięcia Podeszwowe (Ankle Pumps)',
    category: 'rehab_leg',
    phase: 2,
    active: false,
    equipment: ['mat'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 15,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 45,
    unitNote: 'powt.',
    safetyNote: 'WŁĄCZ DOPIERO PO USG I ZGODZIE LEKARZA! Ruch TYLKO do pozycji neutralnej (0°), bez przekraczania kąta prostego w górę.',
    instructions: 'Bez buta, siedząc lub leżąc: powoli kieruj palce w dół (zgięcie podeszwowe) i wracaj delikatnie maksymalnie do linii neutralnej, bez żadnego bólu czy ciągnięcia ścięgna.'
  },
  {
    id: 'ex-p2-iso-calf',
    name: 'Izometria Łydki w Siadzie (Seated Calf Push)',
    category: 'rehab_leg',
    phase: 2,
    active: false,
    equipment: ['chair'],
    type: 'time',
    defaultSets: 3,
    defaultReps: 0,
    defaultDurationSec: 20,
    defaultWeightKg: 0,
    defaultRestSec: 60,
    unitNote: 'sek.',
    safetyNote: 'WŁĄCZ PO ZGODZIE FIZJOTERAPEUTY. Pierwsze kontrolowane pobudzenie mięśnia płaszczkowatego bez rozciągania.',
    instructions: 'Siedząc na krześle ze stopami płasko na podłodze, delikatnie dociskaj przodostopie lewej stopy w podłogę (ok. 30–50% siły) bez podnoszenia pięty wysoko. Zero bólu.'
  },
  {
    id: 'ex-p2-seated-heel-raise',
    name: 'Wspięcia na Palce Siedząc (Seated Heel Raise)',
    category: 'rehab_leg',
    phase: 2,
    active: false,
    equipment: ['chair'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 15,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 60,
    unitNote: 'powt.',
    safetyNote: 'WŁĄCZ PO ZGODZIE FIZJOTERAPEUTY. Pięta schodzi tylko do podłogi — nie z krawędzi schodka!',
    instructions: 'Siedząc na krześle (kolana 90°), powoli unieś obie pięty w górę, zatrzymaj 2 s i powoli opuść na płaską podłogę.'
  },
  {
    id: 'ex-p2-double-bridge',
    name: 'Mostek Pośladkowy Obunóż (Glute Bridge)',
    category: 'rehab_leg',
    phase: 2,
    active: false,
    equipment: ['mat'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 12,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 60,
    unitNote: 'powt.',
    safetyNote: 'WŁĄCZ GDY LEKARZ ZEZWOLI NA CZĘŚCIOWE OBCIĄŻANIE LEWEJ STOPY.',
    instructions: 'Leżąc na plecach, obie stopy płasko na macie. Wypchnij biodra w górę równomiernie z obu pośladków, napnij brzuch u góry.'
  },

  // =========================================================================
  // FAZA 3 — POWRÓT DO OBCIĄŻANIA I SIŁY (DOMYŚLNIE NIEAKTYWNE)
  // =========================================================================
  {
    id: 'ex-p3-seated-kb-calf',
    name: 'Wspięcia Siedząc z Kettlebellem na Kolanie',
    category: 'rehab_leg',
    phase: 3,
    active: false,
    equipment: ['chair', 'kb'],
    type: 'weight_reps',
    defaultSets: 3,
    defaultReps: 12,
    defaultDurationSec: 0,
    defaultWeightKg: 8,
    defaultRestSec: 75,
    unitNote: 'powt.',
    safetyNote: 'Faza 3 — po zgodzie fizjoterapeuty. Budowanie siły mięśnia płaszczkowatego (soleus) kluczowego dla Achillesa.',
    instructions: 'Siedząc na krześle, połóż kettlebell (przez złożony ręcznik) na lewym kolanie. Wykonuj wolne wspięcia na palce (2s w górę, 1s pauza, 3s w dół).'
  },
  {
    id: 'ex-p3-standing-calf',
    name: 'Wspięcia na Palce Stojąc Obunóż',
    category: 'rehab_leg',
    phase: 3,
    active: false,
    equipment: ['none'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 12,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 90,
    unitNote: 'powt.',
    safetyNote: 'Faza 3 — z płaskiej podłogi (bez schodka na początku!). Asekuruj się rękami o ścianę lub krzesło.',
    instructions: 'Stojąc na płaskim podłożu, równomiernie rozłóż ciężar na obie nogi. Powoli wspnij się na palce i kontrolowanie (3s) opuść pięty.'
  },
  {
    id: 'ex-p3-goblet-squat',
    name: 'Przysiad Kielichowy z Kettlebellem (Goblet Squat)',
    category: 'rehab_leg',
    phase: 3,
    active: false,
    equipment: ['kb'],
    type: 'weight_reps',
    defaultSets: 3,
    defaultReps: 10,
    defaultDurationSec: 0,
    defaultWeightKg: 12,
    defaultRestSec: 90,
    unitNote: 'powt.',
    safetyNote: 'Faza 3 — po pełnym odzyskaniu obciążania bez bólu.',
    instructions: 'Trzymaj KB przy klatce. Wykonaj kontrolowany przysiad pilnując symetrycznego obciążenia obu nóg i stabilnego core.'
  },
  {
    id: 'ex-p3-kb-deadlift',
    name: 'Martwy Ciąg z Kettlebellem (KB Deadlift)',
    category: 'core',
    phase: 3,
    active: false,
    equipment: ['kb'],
    type: 'weight_reps',
    defaultSets: 3,
    defaultReps: 10,
    defaultDurationSec: 0,
    defaultWeightKg: 12,
    defaultRestSec: 90,
    unitNote: 'powt.',
    safetyNote: 'Faza 3 — po zgodzie fizjo na pełne obciążanie stojąc.',
    instructions: 'Kettlebell między stopami, proste plecy, wypchnij biodra w tył (hip hinge) i wstań z mocnym dopięciem pośladków.'
  },

  // =========================================================================
  // FAZA 4 — PEŁNA SPRAWNOŚĆ (DOMYŚLNIE NIEAKTYWNE)
  // =========================================================================
  {
    id: 'ex-p4-single-calf',
    name: 'Wspięcia Jednonóż (Progresja Achillesa)',
    category: 'rehab_leg',
    phase: 4,
    active: false,
    equipment: ['none'],
    type: 'reps',
    defaultSets: 3,
    defaultReps: 10,
    defaultDurationSec: 0,
    defaultWeightKg: 0,
    defaultRestSec: 90,
    unitNote: 'powt. (lewa)',
    safetyNote: 'Faza 4 — zaawansowana odbudowa wytrzymałości ścięgna po pełnej zgodzie fizjoterapeuty.',
    instructions: 'Wspięcie na obu nogach w górę, a następnie powolne opuszczanie (3–4 s) na samej lewej nodze — później pełny ruch jednonóż.'
  },
  {
    id: 'ex-p4-kb-swing',
    name: 'Kettlebell Swing (Wymachy)',
    category: 'core',
    phase: 4,
    active: false,
    equipment: ['kb'],
    type: 'weight_reps',
    defaultSets: 4,
    defaultReps: 15,
    defaultDurationSec: 0,
    defaultWeightKg: 16,
    defaultRestSec: 90,
    unitNote: 'powt.',
    safetyNote: 'Faza 4 — dynamiczny powrót do klasycznego treningu kettlebell!',
    instructions: 'Dynamiczny wyprost bioder, proste plecy, mocny brzuch. Siła idzie z bioder, ręce są tylko liną.'
  },
  {
    id: 'ex-p4-farmers-walk',
    name: 'Spacer Farmera z Kettlebellem',
    category: 'upper_pull',
    phase: 4,
    active: false,
    equipment: ['kb'],
    type: 'time',
    defaultSets: 3,
    defaultReps: 0,
    defaultDurationSec: 40,
    defaultWeightKg: 16,
    defaultRestSec: 75,
    unitNote: 'sek.',
    safetyNote: 'Faza 4 — pełne obciążenie chodu + chwyt + stabilizacja core.',
    instructions: 'Chwyć ciężki KB w jedną lub obie ręce, wyprostowana sylwetka, barki ściągnięte, stabilny marsz.'
  }
];

// Domyślny, przemyślany plan tygodniowy (0 = Niedziela, 1 = Poniedziałek ... 6 = Sobota)
// Ułożony specjalnie pod fazę "odrdzewiania" w bucie: 6 zróżnicowanych dni (w tym dni lżejsze/mobilność) + Niedziela regeneracji.
export const DAY_NAMES = [
  { id: 1, short: 'Pon', full: 'Poniedziałek' },
  { id: 2, short: 'Wt',  full: 'Wtorek' },
  { id: 3, short: 'Śr',  full: 'Środa' },
  { id: 4, short: 'Czw', full: 'Czwartek' },
  { id: 5, short: 'Pt',  full: 'Piątek' },
  { id: 6, short: 'Sob', full: 'Sobota' },
  { id: 0, short: 'Nd',  full: 'Niedziela' }
];

export const DEFAULT_WEEKLY_PLAN = {
  1: {
    title: 'Rozgrzewka → Siła Push + Core + Lewa Noga',
    exercises: [
      'ex-cat-cow', 'ex-shoulder-dislocates', // Rozgrzewka kręgosłupa i barków
      'ex-pushups-3pt', 'ex-kb-floor-press', 'ex-dead-bug', 'ex-quad-sets', 'ex-slr-left',
      'ex-childs-pose' // Wyciszenie
    ]
  },
  2: {
    title: 'Rozgrzewka → Plecy/Barki + Deska + Biodro',
    exercises: [
      'ex-open-book', 'ex-shoulder-dislocates', // Rozgrzewka barków i piersiowego
      'ex-band-pull-aparts', 'ex-band-row', 'ex-kb-halo', 'ex-plank-3pt', 'ex-side-hip-abd',
      'ex-sphinx' // Wyciszenie
    ]
  },
  3: {
    title: 'Mobilność + Ochrona Mięśni Nogi',
    exercises: [
      'ex-cat-cow', 'ex-sphinx',
      'ex-quad-sets', 'ex-adductor-squeeze', 'ex-pallof-press',
      'ex-cobra', 'ex-childs-pose'
    ]
  },
  4: {
    title: 'Rozgrzewka → Kettlebell + Core + Lewa Noga',
    exercises: [
      'ex-cat-cow', 'ex-shoulder-dislocates', // Rozgrzewka przed Z-Press i pompkami!
      'ex-pushups-3pt', 'ex-kb-z-press', 'ex-kb-pullover', 'ex-side-plank-knees', 'ex-band-knee-ext',
      'ex-cobra' // Wyciszenie
    ]
  },
  5: {
    title: 'Rozgrzewka → Ramiona/Plecy + Brzuch + Rozciąganie',
    exercises: [
      'ex-open-book', 'ex-band-pull-aparts', // Rozgrzewka góry ciała
      'ex-band-row', 'ex-kb-biceps', 'ex-kb-triceps', 'ex-hollow-bent', 'ex-slr-left',
      'ex-childs-pose' // Wyciszenie
    ]
  },
  6: {
    title: 'Rozgrzewka → Odrdzewianie Całego Ciała',
    exercises: [
      'ex-cat-cow', 'ex-sphinx', 'ex-band-pull-aparts', // Rozgrzewka PRZED Kettlebell Halo!
      'ex-kb-halo', 'ex-dead-bug', 'ex-clamshells', 'ex-prone-hip-ext',
      'ex-childs-pose' // Wyciszenie
    ]
  },
  0: {
    title: 'Aktywna Regeneracja i Rozruch (Lekki)',
    exercises: [
      'ex-cat-cow', 'ex-sphinx', 'ex-cobra', 'ex-open-book', 'ex-childs-pose', 'ex-quad-sets'
    ]
  }
};
