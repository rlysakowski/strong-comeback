// Szczegółowe przewodniki techniczne (krok po kroku), zapytania YouTube oraz typy schematów
// dla wszystkich 40 ćwiczeń w bazie Żelazny Powrót.
//
// sides: 1 (jednostronne / oburącz w jednej serii) lub 2 (obie strony w ramach jednej serii)
// secPerRep: realny czas jednego powtórzenia z tempem (do dokładnego wyliczania czasu trwania setu)

export const EXERCISE_GUIDES = {
  'ex-quad-sets': {
    diagram: 'quad_sets',
    sides: 1,
    secPerRep: 8, // 5s napięcia + 3s rozluźnienia
    ytQuery: 'quad sets exercise physical therapy knee towel',
    setup: 'Połóż się wygodnie na plecach na karimacie. Pod lewe kolano podłóż niewielki zwinięty ręcznik. Prawa noga może być ugięta w kolanie ze stopą na macie, żeby odciążyć lędźwia.',
    execution: 'Mocno wciśnij tylną część lewego kolana w ręcznik, napinając mięsień czworogłowy uda na 5 sekund (poczujesz, jak rzepka lekko podciąga się w górę). Następnie rozluźnij mięsień na 3 sekundy. Oddychaj spokojnie.',
    mistakes: 'Nie wstrzymuj oddechu, nie unoś pięty na siłę i nie ruszaj stopą wewnątrz buta — cała praca ma iść wyłącznie z mięśnia uda.'
  },
  'ex-slr-left': {
    diagram: 'supine_leg',
    sides: 1,
    secPerRep: 4,
    ytQuery: 'straight leg raise exercise physical therapy proper form',
    setup: 'Leżąc na plecach, ugnij prawą nogę (stopa płasko na macie — chroni dolny odcinek pleców przy 191 cm wzrostu). Lewa noga w bucie leży wyprostowana na macie.',
    execution: 'Najpierw mocno napnij lewe udo (zablokuj kolano), a potem powoli unieś prostą lewą nogę na wysokość ok. 30–40 cm (do poziomu prawego kolana). Zatrzymaj na 1 sekundę u góry i opuszczaj powoli przez 2–3 sekundy.',
    mistakes: 'Nie zginaj lewego kolana w trakcie ruchu i nie rzucaj nogą zamachem! Jeśli lędźwia odrywają się od maty, unoś nogę niżej i mocniej napnij brzuch.'
  },
  'ex-side-hip-abd': {
    diagram: 'side_lying',
    sides: 1,
    secPerRep: 3.5,
    ytQuery: 'side lying hip abduction physical therapy glute medius',
    setup: 'Połóż się na prawym boku na karimacie (głowa podparta ręką lub poduszką). Dolną (prawą) nogę lekko ugnij w kolanie dla stabilności. Lewa noga w bucie wyprostowana w linii tułowia.',
    execution: 'Napnij brzuch i powoli unoś prostą lewą nogę bokiem w górę na wysokość ok. 35–45 cm (lekko cofniętą do tyłu względem biodra). Zatrzymaj 1 sekundę na górze i powoli opuść bez rzucania.',
    mistakes: 'Nie przekręcaj bioder do tyłu i nie kieruj kolana w sufit — wtedy zamiast pośladka pracuje przód uda. Biodra muszą stać pionowo jak przy ścianie.'
  },
  'ex-clamshells': {
    diagram: 'clamshell',
    sides: 2,
    secPerRep: 3,
    ytQuery: 'clamshell exercise resistance band physical therapy',
    setup: 'Załóż gumę oporową nad kolana. Połóż się na boku, zegnij kolana pod kątem ok. 90°, stopy złączone za sobą. Tułów, biodra i pięty w jednej linii.',
    execution: 'Trzymając stopy razem (bez nacisku na lewe ścięgno), powoli otwieraj górne kolano w górę przeciw oporowi gumy. Zatrzymaj 1–2 sekundy w najwyższym punkcie, poczuj pieczenie z boku pośladka i wolno zamknij. Zrób obie strony.',
    mistakes: 'Nie odchylaj górnego biodra do tyłu — lepiej otworzyć kolano trochę mniejszym zakresem, ale z całkowicie nieruchomą miednicą.'
  },
  'ex-band-knee-ext': {
    diagram: 'seated_leg',
    sides: 1,
    secPerRep: 4,
    ytQuery: 'seated resistance band knee extension quad rehab',
    setup: 'Usiądź wysoko i prosto na stabilnym krześle. Zaczep gumę o tylną nogę krzesła, a drugi koniec przełóż na przednią część goleni lewej nogi (na skorupę buta, wysoko — NIGDY na piętę ani ścięgno).',
    execution: 'Powoli prostuj lewe kolano do pełnego wyprostu, mocno napinając udo. Przytrzymaj 2 sekundy w pełnym wyproście i przez 3 sekundy opuszczaj nogę z powrotem.',
    mistakes: 'Nie szarp nogą i nie odchylaj tułowia do tyłu podczas prostowania kolana. Jeśli guma zsuwa się w stronę kostki, przenieś ją wyżej na goleń.'
  },
  'ex-prone-hip-ext': {
    diagram: 'prone_hip_ext',
    sides: 1,
    secPerRep: 4,
    ytQuery: 'prone hip extension glute exercise physical therapy',
    setup: 'Połóż się na brzuchu na karimacie, czoło oprzyj na złożonych dłoniach. Pod lewą goleń (tuż nad butem) podłóż zwinięty ręcznik/poduszkę, by but nie wyginał stopy o podłogę.',
    execution: 'Napnij lekko brzuch (podwiń miednicę), następnie mocno napnij lewy pośladek i unieś wyprostowane lewe udo zaledwie o 5–10 cm nad matę. Przytrzymaj 2 sekundy i spokojnie opuść.',
    mistakes: 'Nie unoś nogi wysoko kosztem wyginania dolnych pleców (lędźwi)! Ruch ma być mały, ale w 100% z pośladka.'
  },
  'ex-adductor-squeeze': {
    diagram: 'adductor_squeeze',
    sides: 1,
    secPerRep: 1,
    ytQuery: 'isometric hip adductor pillow squeeze exercise',
    setup: 'Leżąc na plecach z kolanami ugiętymi, włóż złożoną poduszkę lub zwinięty gruby ręcznik między kolana. Pod lewą łydką/butem możesz położyć niską poduszkę, żeby stopa leżała luźno.',
    execution: 'Ściskaj poduszkę oboma kolanami na ok. 70–80% siły przez wyznaczony czas (np. 30 sekund). Oddychaj równomiernie — nie wstrzymuj powietrza.',
    mistakes: 'Nie spinaj karku ani ramion i nie wstrzymuj oddechu (ciśnienie!). Napięcie ma być w wewnętrznej stronie ud i w dole brzucha.'
  },
  'ex-cross-glute-bridge': {
    diagram: 'supine_bridge',
    sides: 1,
    secPerRep: 4,
    ytQuery: 'single leg glute bridge proper form physical therapy',
    setup: 'Połóż się na plecach. Prawą (zdrową) stopę postaw płasko na macie blisko pośladka. Lewą nogę w bucie unieś w powietrzu (kolano lekko ugięte lub skierowane w stronę klatki — ZERO kontaktu z podłogą).',
    execution: 'Na wydechu wypchnij biodra w górę z prawej pięty i prawego pośladka, aż tułów i prawe udo utworzą prostą linię. Zatrzymaj na 2 sekundy u góry i powoli opuść biodra na matę.',
    mistakes: 'Nie wypychaj bioder z dolnych pleców — żebra zostają schowane, a praca idzie z prawego pośladka. Lewa noga pozostaje cały czas w powietrzu.'
  },
  'ex-dead-bug': {
    diagram: 'dead_bug',
    sides: 1,
    secPerRep: 5,
    ytQuery: 'dead bug exercise proper form lower back core',
    setup: 'Leżąc na plecach, unieś ręce pionowo nad barki, a nogi zegnij w kolanach i biodrach pod kątem 90° (piszczele równolegle do podłogi). Wciśnij odcinek lędźwiowy mocno w karimatę — zero przerwy pod plecami!',
    execution: 'Zrób powolny wydech i opuść jednocześnie prawą rękę za głowę oraz wyprostuj lewą nogę przed siebie (na początku możesz prostować lewą nogę tylko do połowy, bo but waży!). Wróć powoli do startu i zmień stronę.',
    mistakes: 'Kluczowy błąd przy 191 cm: odrywanie lędźwi od maty! Jeśli dolne plecy puszczają podłogę, opuszczaj nogę wyżej nad ziemią (pod kątem 45° zamiast nisko).'
  },
  'ex-plank-3pt': {
    diagram: 'plank',
    sides: 1,
    secPerRep: 1,
    ytQuery: 'forearm plank proper form posterior pelvic tilt',
    setup: 'Oprzyj przedramiona na karimacie (łokcie dokładnie pod barkami). Oprzyj ciężar głównie na prawej stopie, a podeszwę sztywnego buta ortopedycznego dostaw lekko dla stabilizacji.',
    execution: 'Napnij mocno brzuch (jakbyś miał przyjąć cios), podwiń miednicę (napnij pośladki) i utrzymaj ciało w sztywnej linii prostej przez wyznaczony czas. Oddychaj spokojnie nosem i ustami.',
    mistakes: 'Nie opuszczaj bioder w dół (ból lędźwi!) i nie zapieraj się mocno palcami lewej stopy wewnątrz buta. W razie jakiegokolwiek ciągnięcia w łydce — unieś lewą nogę lub zejdź na kolana.'
  },
  'ex-plank-shoulder-taps': {
    diagram: 'pushup',
    sides: 1,
    secPerRep: 3.5,
    ytQuery: 'plank shoulder taps anti rotation core proper form',
    setup: 'Wejdź w wysoki podpór jak do pompek (dłonie pod barkami). Stopy rozstaw nieco szerzej niż biodra — większość ciężaru na prawej nodze, podeszwa buta orto tylko stabilizuje.',
    execution: 'Napnij mocno brzuch i pośladki. Powoli oderwij prawą dłoń i dotknij lewego barku na 1 sekundę, odłóż dłoń i zrób to samo lewą dłonią do prawego barku. Cały czas pilnuj, by biodra nie bujały się na boki!',
    mistakes: 'Zbyt szybkie machanie rękami i kołysanie miednicą. Wyobraź sobie, że na dolnych plecach stoi pełna szklanka wody — im wolniej, tym lepiej dla brzucha.'
  },
  'ex-side-plank-knees': {
    diagram: 'side_plank',
    sides: 2,
    secPerRep: 1,
    ytQuery: 'modified side plank from knees proper form',
    setup: 'Połóż się na boku, łokieć dokładnie pod barkiem, przedramię skierowane do przodu. Kolana ugięte pod kątem 90° w linii z tułowiem — stopy wiszą swobodnie z tyłu bez obciążenia.',
    execution: 'Unieś biodra w górę i lekko wypchnij je do przodu, tworząc prostą linię od głowy przez tułów aż do kolan. Przytrzymaj założony czas na jednym boku, potem zmień bok.',
    mistakes: 'Nie zapadaj się w barku (odpychaj się aktywnie łokciem od podłogi) i nie cofaj pośladków w tył.'
  },
  'ex-pallof-press': {
    diagram: 'pallof_press',
    sides: 2,
    secPerRep: 4,
    ytQuery: 'seated pallof press resistance band core exercise',
    setup: 'Zaczep gumę na wysokości klatki piersiowej (np. o klamkę drzwi lub stabilny słupek). Usiądź bokiem do zaczepu na krześle lub karimacie, chwyć gumę oburącz przy mostku — guma ma być już lekko napięta.',
    execution: 'Wyprostuj plecy, napnij brzuch i powoli wypchnij ręce prosto przed klatkę. Przytrzymaj 2 sekundy, nie pozwalając gumie skręcić Twojego tułowia w bok, a potem powoli wróć do mostka. Zrób obie strony.',
    mistakes: 'Nie unoś barków do uszu i nie uciekaj rękami w stronę zaczepu gumy — dłonie mają iść idealnie na wprost linii mostka.'
  },
  'ex-hollow-bent': {
    diagram: 'hollow_body',
    sides: 1,
    secPerRep: 1,
    ytQuery: 'tuck hollow body hold beginner core exercise',
    setup: 'Leżąc na plecach na karimacie, zegnij kolana i unieś je nad biodra. Wciśnij odcinek lędźwiowy mocno w matę.',
    execution: 'Na wydechu lekko unieś łopatki i głowę nad matę (broda lekko schowana, patrz w stronę kolan), ręce wyciągnij prosto wzdłuż tułowia nad podłogą. Utrzymuj ciągłe napięcie brzucha przez zadany czas.',
    mistakes: 'Nie ciągnij głowy brodą do klatki (zmęczenie szyi) i nie odrywaj lędźwi od maty. Jeśli poczujesz lędźwia, przyciągnij kolana bliżej klatki.'
  },
  'ex-superman': {
    diagram: 'superman',
    sides: 1,
    secPerRep: 4,
    ytQuery: 'prone back extension upper body superman physical therapy',
    setup: 'Leżąc na brzuchu, podłóż poduszkę pod lewą goleń, żeby lewy but leżał swobodnie bez nacisku. Ręce ułóż przed sobą ugięte w literę W (lub wyciągnięte w Y). Nogi zostają spokojnie na macie.',
    execution: 'Ściągnij łopatki, napnij delikatnie pośladki i unieś klatkę piersiową oraz ręce kilka centymetrów nad matę (wzrok cały czas w dół na karimatę). Zatrzymaj 2 sekundy i powoli opuść.',
    mistakes: 'Nie zadzieraj głowy wysoko do góry (przeciąża kark) i nie wyginaj się przesadnie w lędźwiach — wystarczy niewielkie, kontrolowane uniesienie.'
  },
  'ex-pushups-3pt': {
    diagram: 'pushup',
    sides: 1,
    secPerRep: 3,
    ytQuery: 'push up proper form elbows 45 degrees core',
    setup: 'Ustaw dłonie nieco szerzej niż szerokość barków, palce skierowane lekko na zewnątrz. Ciało w jednej sztywnej linii (brzuch i pośladki spięte). Ciężar głównie na prawej nodze, podeszwa buta orto lekko stabilizuje.',
    execution: 'Na wdechu schodź klatką nisko z pełną kontrolą (łokcie prowadź pod kątem ok. 45° od tułowia, nie na boki!). Na wydechu wyciśnij ciało dynamicznie w górę do pełnego wyprostu rąk.',
    mistakes: 'Nie rozstawiaj łokci pod kątem 90° (przeciąża barki) i nie zapadaj się biodrami. W razie zmęczenia w 2. lub 3. serii albo napięcia w lewej łydce — przejdź na kolana lub unieś lewą nogę.'
  },
  'ex-kb-floor-press': {
    diagram: 'floor_press',
    sides: 2,
    secPerRep: 3.5,
    ytQuery: 'single arm kettlebell floor press proper form',
    setup: 'Połóż się na boku przy kettlebellu, chwyć go oburącz i przetocz się bezpiecznie na plecy (chronisz bark!). Prawa noga ugięta ze stopą na macie, lewa prosta w bucie. Jedna ręka trzyma KB z łokciem na podłodze, druga leży na ziemi dla równowagi.',
    execution: 'Napnij brzuch i wyciśnij kettlebell pionowo nad bark na wydechu. Powoli opuszczaj (2–3s), aż tylna część ramienia delikatnie dotknie maty, zrób krótką pauzę i wyciśnij ponownie. Zrób obie ręce.',
    mistakes: 'Nie uderzaj łokciem o podłogę i nie wyginaj nadgarstka w tył — pięść ma być prosto w linii z przedramieniem. Przy odkładaniu KB zawsze użyj obu rąk!'
  },
  'ex-kb-z-press': {
    diagram: 'seated_press',
    sides: 2,
    secPerRep: 4,
    ytQuery: 'kettlebell z press seated overhead press proper form',
    setup: 'Usiądź na karimacie z wyprostowanymi nogami w lekkim rozkroku (jeśli trudno utrzymać proste plecy, usiądź na złożonym kocu lub twardej poduszce!). Lewa noga w bucie leży luźno. Kettlebell w pozycji rack przy klatce.',
    execution: 'Wyprostuj maksymalnie plecy, napnij brzuch (kluczowe!) i wyciśnij KB pionowo nad głowę, aż biceps znajdzie się przy uchu. Opuszczaj kontrolowanie do klatki. Zrób prawą i lewą rękę.',
    mistakes: 'Nie odchylaj tułowia do tyłu i nie garb się — przy 191 cm Z-Press od razu obnaża słabszy core, dlatego zacznij spokojnie od 8 kg!'
  },
  'ex-kb-pullover': {
    diagram: 'kb_pullover',
    sides: 1,
    secPerRep: 4,
    ytQuery: 'kettlebell pullover lying on floor core chest',
    setup: 'Połóż się na plecach (prawa stopa na macie, lewa noga prosta lub lekko ugięta). Chwyć kettlebell oburącz za boki uchwytu (za „rogi”) i wyprostuj ramiona nad klatką piersiową.',
    execution: 'Wciśnij lędźwia w karimatę! Na lekko ugiętych łokciach przenoś KB powoli za głowę, aż poczujesz przyjemne rozciągnięcie klatki i bardzo mocną pracę brzucha. Na wydechu wróć nad klatkę.',
    mistakes: 'Nie pozwalaj, aby żebra wypięły się w górę i lędźwia oderwały się od podłogi — zatrzymaj ruch za głową dokładnie tam, gdzie jeszcze trzymasz płaskie plecy.'
  },
  'ex-kb-triceps': {
    diagram: 'kb_triceps',
    sides: 1,
    secPerRep: 3.5,
    ytQuery: 'seated kettlebell overhead tricep extension proper form',
    setup: 'Usiądź prosto na stabilnym krześle, stopy luźno (bez obciążania lewej). Chwyć kettlebell oburącz za boki uchwytu i unieś nad głowę.',
    execution: 'Trzymając łokcie blisko głowy (skierowane w przód, nie szeroko na boki), zegnij przedramiona opuszczając KB powoli za głowę. Na wydechu wyprostuj ręce napinając mocno tricepsy.',
    mistakes: 'Nie wyginaj lędźwi w łuk i nie rozchylaj łokci szeroko. Ruch odbywa się wyłącznie w stawach łokciowych.'
  },
  'ex-band-row': {
    diagram: 'seated_row',
    sides: 1,
    secPerRep: 3.5,
    ytQuery: 'seated resistance band row proper form back',
    setup: 'Usiądź prosto na karimacie. Zaczep gumę TYLKO o PRAWĄ (zdrową) stopę albo o stabilną nogę stołu/klamkę z przodu (nigdy o lewą stopę!). Chwyć końce gumy z wyprostowanymi rękami.',
    execution: 'Opuść barki w dół, wypnij lekko klatkę i przyciągnij dłonie w stronę dolnych żeber, prowadząc łokcie blisko tułowia. Mocno ściśnij łopatki na 1–2 sekundy, potem powoli wróć.',
    mistakes: 'Nie garb pleców, nie podciągaj barków do uszu i nie odchylaj się mocno do tyłu — ciągniesz plecami, nie zamachem tułowia.'
  },
  'ex-band-pull-aparts': {
    diagram: 'band_pull_aparts',
    sides: 1,
    secPerRep: 3,
    ytQuery: 'resistance band pull aparts proper form shoulders',
    setup: 'Usiądź prosto na krześle lub karimacie. Chwyć gumę nachwytem przed sobą na wysokości barków, ręce wyprostowane (łokcie minimalnie miękkie).',
    execution: 'Rozciągnij gumę płynnie na boki, aż jej środek dotknie klatki piersiowej, łącząc łopatki z tyłu pleców. Zatrzymaj na 1 sekundę i z pełną kontrolą wróć do przodu.',
    mistakes: 'Nie unoś barków do góry i nie wyginaj kręgosłupa. Jeśli guma jest za twarda, chwyć ją szerzej lub użyj pojedynczej warstwy.'
  },
  'ex-kb-halo': {
    diagram: 'kb_halo',
    sides: 2,
    secPerRep: 4,
    ytQuery: 'seated kettlebell halo proper form shoulders core',
    setup: 'Usiądź prosto na krześle lub na karimacie. Chwyć kettlebell „do góry dnem” (kulą w górę) za boki uchwytu na wysokości brody, łokcie skierowane w dół.',
    execution: 'Napnij brzuch jak pancerz. Powoli zataczaj kettlebellem ciasne koło wokół głowy (za jednym uchem, za potylicą, za drugim uchem i z powrotem przed brodę). Zrób 8 obrotów w prawo i 8 w lewo.',
    mistakes: 'Głowa i tułów mają być nieruchome — to kettlebell krąży wokół głowy, nie głowa wokół kettlebella! Zacznij od 8 kg.'
  },
  'ex-kb-biceps': {
    diagram: 'kb_biceps',
    sides: 1,
    secPerRep: 4,
    ytQuery: 'seated kettlebell hammer curl biceps proper form',
    setup: 'Usiądź prosto na krześle. Chwyć kettlebell oburącz za boki uchwytu przed sobą (lub użyj gumy zaczepionej pod prawą stopą). Łokcie przyklejone do boków tułowia.',
    execution: 'Uginaj ramiona w górę bez kołysania tułowiem, mocno napnij bicepsy na 1 sekundę u góry i powoli opuszczaj przez 3 sekundy (faza opuszczania buduje najwięcej siły!).',
    mistakes: 'Nie odrywaj łokci do przodu ani nie bujaj plecami, żeby „zarzucić” ciężar.'
  },
  'ex-open-book': {
    diagram: 'mobility_twist',
    sides: 2,
    secPerRep: 6,
    ytQuery: 'open book thoracic rotation stretch physical therapy',
    setup: 'Połóż się na boku, kolana ugięte pod 90° i złożone jedno na drugim (warto włożyć poduszkę między kolana). Obie ręce wyciągnięte prosto przed klatkę, dłonie złączone jak zamknięta książka.',
    execution: 'Powoli otwieraj górną rękę szerokim łukiem na drugą stronę, wodząc wzrokiem za dłonią, aż klatka otworzy się w stronę sufitu. W maksymalnym otwarciu weź głęboki wydech (2–3s) i wróć. Zrób obie strony.',
    mistakes: 'Nie pozwól, żeby górne kolano oderwało się i pojechało za ręką — kolana zostają razem, żeby rotacja szła w kręgosłup piersiowy, a nie w lędźwia.'
  },
  'ex-cat-cow': {
    diagram: 'cat_cow',
    sides: 1,
    secPerRep: 6,
    ytQuery: 'cat cow stretch proper form spine mobility',
    setup: 'Wejdź w klęk podparty (dłonie pod barkami, kolana pod biodrami). Pod lewe kolano i goleń podłóż grubą poduszkę lub zwinięty koc, tak by lewy but wisiał swobodnie bez nacisku palców o podłogę.',
    execution: 'Na powolnym wydechu zaokrąglij cały kręgosłup w górę jak kot, chowając głowę między ramiona (3s). Na wdechu łagodnie opuść brzuch, otwórz klatkę i lekko unieś wzrok (3s).',
    mistakes: 'Nie rób tego szybko ani nie zapadaj się gwałtownie w lędźwiach — ruch ma być płynny i zsynchronizowany z oddechem.'
  },
  'ex-shoulder-dislocates': {
    diagram: 'shoulder_dislocates',
    sides: 1,
    secPerRep: 5,
    ytQuery: 'resistance band shoulder dislocates mobility exercise',
    setup: 'Usiądź prosto na krześle lub karimacie. Chwyć lekką gumę bardzo szeroko przed udami (im szerzej, tym łatwiej dla barków).',
    execution: 'Trzymając wyprostowane łokcie i lekko napiętą gumę, przenieś ją płynnym łukiem nad głową za plecy aż do pośladków, a następnie z powrotem przed siebie.',
    mistakes: 'Nie zginaj łokci i nie wypychaj żeber w przód — jeśli czujesz kłucie lub opór w barkach, chwyć gumę jeszcze szerzej!'
  },
  'ex-hamstring-safe': {
    diagram: 'hamstring_band',
    sides: 2,
    secPerRep: 1,
    ytQuery: 'supine hamstring stretch behind thigh no ankle dorsiflexion',
    setup: 'Połóż się na plecach. Przełóż gumę (lub ręcznik) ZA UDO (tuż pod kolanem) — NIGDY za stopę na lewej nodze, żeby nie pociągać palców i nie naciągać ścięgna Achillesa!',
    execution: 'Delikatnie przyciągaj udo w stronę klatki i stopniowo prostuj kolano, aż poczujesz łagodne, przyjemne ciągnięcie w środku tylnej części uda (nie za kolanem i nie w łydce). Oddychaj głęboko przez 30s na każdą nogę.',
    mistakes: 'ZERO rozciągania przez stopę na lewej nodze! Nie ciągnij do bólu — skala rozciągania to łagodne 5–6/10.'
  },
  'ex-figure-4': {
    diagram: 'figure_4',
    sides: 2,
    secPerRep: 1,
    ytQuery: 'supine figure 4 piriformis glute stretch physical therapy',
    setup: 'Połóż się na plecach z ugiętymi kolanami. W każdej serii rozciągaj OBIE strony (30s jedna, potem 30s druga). Oprzyj zewnętrzną stronę goleni jednej nogi na udzie drugiej (cyfra „4”). Gdy lewa (uszkodzona) noga w bucie jest u góry — oprzyj ją wyżej (częścią goleni nad butem), tak by skorupa buta nie dociskała do uda!',
    execution: 'Chwyć oburącz (lub za pomocą ręcznika) tylną stronę uda dolnej nogi i delikatnie przyciągaj w stronę klatki, aż poczujesz łagodne rozciąganie w pośladku (skala 5/10). Zrób 30s na prawą stronę i 30s na lewą.',
    mistakes: 'Nie przyciągaj nogi na siłę, gdy lewa noga w bucie jest u góry — większy wysiłek potrafi wywołać wyczuwalny nacisk w bucie w okolicy ścięgna. Wtedy zmniejsz zakres albo oznacz ćwiczenie pomarańczowym światełkiem 🟠.'
  },
  'ex-sphinx': {
    diagram: 'sphinx',
    sides: 1,
    secPerRep: 1,
    ytQuery: 'sphinx pose stretch lower back mobility proper form',
    setup: 'Połóż się na brzuchu na karimacie. Pod lewą goleń (tuż nad butem) podłóż zwinięty ręcznik lub poduszkę, żeby lewa stopa/but leżały swobodnie. Łokcie ustaw dokładnie pod barkami, przedramiona równolegle na macie.',
    execution: 'Odepchnij się łagodnie przedramionami, opuść barki daleko od uszu i wyciągnij czubek głowy w górę, delikatnie otwierając klatkę piersiową. Oddychaj spokojnie brzuchem przez 40 sekund.',
    mistakes: 'Nie zapadaj się głową między barki (nie garb się) i nie napinaj mocno pośladków — ma to być przyjemne, łagodne rozciągnięcie przodu tułowia i rozruszanie kręgosłupa.'
  },
  'ex-cobra': {
    diagram: 'cobra',
    sides: 1,
    secPerRep: 1,
    ytQuery: 'cobra pose stretch proper form lower back chest',
    setup: 'Połóż się na brzuchu (poduszka pod lewą golenią dla swobody buta). Dłonie ustaw na macie po bokach klatki piersiowej, łokcie przytulone blisko żeber.',
    execution: 'Na spokojnym wdechu powoli unoś klatkę piersiową, prostując łokcie tylko do komfortowego zakresu (biodra i spojenie łonowe zostają na macie!). Opuść barki w dół, oddychaj spokojnie przez 30s.',
    mistakes: 'Nie prostuj rąk na siłę, jeśli czujesz kłucie w lędźwiach (lepiej zostać w połowie kobry albo wrócić do Sfinksa) i nie zadzieraj głowy mocno w tył.'
  },
  'ex-childs-pose': {
    diagram: 'childs_pose',
    sides: 1,
    secPerRep: 1,
    ytQuery: 'modified childs pose pillow under knees hips physical therapy',
    setup: 'Uklęknij na karimacie z kolanami nieco szerzej niż biodra. WAŻNE W BUCIE: połóż grubą poduszkę/złożony koc między pośladkami a łydkami (lub wysuń lewą stopę na zewnątrz maty na poduszce), żeby NIE siadać ciężarem bezpośrednio na bucie ani pięcie!',
    execution: 'Cofnij powoli biodra w stronę poduszki, wyciągnij ręce daleko przed siebie na podłodze i rozluźnij kark (czoło oprzyj na macie lub złożonej poduszce). Z każdym wydechem rozluźniaj plecy i barki przez 40s.',
    mistakes: 'Nigdy nie dociskaj ciężarem ciała tylnej części buta ani pięty lewej nogi — poduszka między udami a łydkami daje pełen komfort rozciągania pleców przy zerowym ryzyku dla Achillesa.'
  },

  // =========================================================================
  // FAZY 2–4 (PRZYSZŁE — PO ZGODZIE LEKARZA / FIZJOTERAPEUTY)
  // =========================================================================
  'ex-p2-ankle-pumps': {
    diagram: 'calf_raise',
    sides: 1,
    secPerRep: 3.5,
    ytQuery: 'achilles tendon rehab gentle ankle pumps neutral range',
    setup: 'WYŁĄCZNIE PO ZGODZIE LEKARZA I USG. Siedząc lub leżąc bez buta, oprzyj łydkę na poduszce tak, by pięta wisiała swobodnie.',
    execution: 'Powoli kieruj palce stopy w dół (zgięcie podeszwowe), a następnie wracaj łagodnie maksymalnie do linii neutralnej (kąt prosty 0°), bez przekraczania w górę i bez żadnego bólu.',
    mistakes: 'Nigdy nie ciągnij palców na siłę w stronę goleni (zgięcie grzbietowe) w wczesnej fazie rehabilitacji!'
  },
  'ex-p2-iso-calf': {
    diagram: 'calf_raise',
    sides: 1,
    secPerRep: 1,
    ytQuery: 'seated isometric calf push achilles rehab physical therapy',
    setup: 'PO ZGODZIE FIZJOTERAPEUTY. Usiądź na krześle, stopy płasko na podłodze, kolana zgięte 90°.',
    execution: 'Delikatnie dociskaj przodostopie lewej stopy w podłogę (30–50% siły) bez wysokiego podnoszenia pięty. Utrzymuj równe, bezbolesne napięcie łydki przez 20s.',
    mistakes: 'Zbyt mocne wciskanie powodujące ból ścięgna — ma być lekka, bezpieczna aktywacja mięśnia płaszczkowatego.'
  },
  'ex-p2-seated-heel-raise': {
    diagram: 'calf_raise',
    sides: 1,
    secPerRep: 4,
    ytQuery: 'seated heel raise achilles tendon rehab physical therapy',
    setup: 'PO ZGODZIE FIZJOTERAPEUTY. Usiądź na krześle ze stopami płasko na podłodze (bez podwyższenia!).',
    execution: 'Powoli unieś obie pięty w górę (2s), zatrzymaj na 1–2s u góry i bardzo powoli opuść pięty z powrotem na płaską podłogę (3s).',
    mistakes: 'Nie opuszczaj pięt poniżej poziomu podłoża (zero schodka na tym etapie!) i nie szarp ruchem.'
  },
  'ex-p2-double-bridge': {
    diagram: 'supine_bridge',
    sides: 1,
    secPerRep: 4,
    ytQuery: 'double leg glute bridge proper form physical therapy',
    setup: 'PO ZGODZIE NA OBCIĄŻANIE. Leżąc na plecach, obie stopy płasko na karimacie na szerokość bioder.',
    execution: 'Wypchnij biodra w górę równomiernie z obu pośladków, napinając brzuch i nie przeprostowując lędźwi. Pauza 2s u góry i wolny powrót.',
    mistakes: 'Uciekanie ciężarem tylko na zdrową nogę — pilnuj równego docisku obu stóp.'
  },
  'ex-p3-seated-kb-calf': {
    diagram: 'calf_raise',
    sides: 1,
    secPerRep: 5,
    ytQuery: 'seated weighted calf raise kettlebell soleus achilles rehab',
    setup: 'FAZA 3 (po zgodzie fizjo). Usiądź na krześle, połóż złożony ręcznik na kolanie lewej nogi i oprzyj na nim kettlebell (start od 8 kg).',
    execution: 'Wykonuj wolne wspięcia na palce: 2 sekundy w górę, 1 sekunda pauzy, 3 sekundy kontrolowanego opuszczania na płaską podłogę.',
    mistakes: 'Zbyt szybkie „odbijanie” z dołu — ścięgno Achillesa najlepiej wzmacnia wolna, ciężka praca pod kontrolą.'
  },
  'ex-p3-standing-calf': {
    diagram: 'calf_raise',
    sides: 1,
    secPerRep: 5,
    ytQuery: 'standing double leg calf raise achilles rehab proper form',
    setup: 'FAZA 3 (bez buta, po zgodzie fizjo). Stań na płaskiej podłodze, dłonie lekko oparte o ścianę lub oparcie krzesła dla asekuracji.',
    execution: 'Równomiernie rozłóż ciężar na obie stopy. Powoli wspnij się na palce (2s), zatrzymaj 1s i wolno (3s) opuść pięty na podłogę.',
    mistakes: 'Przerzucanie 80% ciężaru na zdrową prawą nogę — obserwuj w lustrze symetrię obu pięt.'
  },
  'ex-p3-goblet-squat': {
    diagram: 'kb_hinge',
    sides: 1,
    secPerRep: 4,
    ytQuery: 'kettlebell goblet squat proper form tall lifters',
    setup: 'FAZA 3 (pełne obciążanie). Stań nieco szerzej niż barki, palce lekko na zewnątrz. Trzymaj kettlebell oburącz przy klatce piersiowej.',
    execution: 'Napnij brzuch, cofnij lekko biodra i zejdź kontrolowanie w przysiad, prowadząc kolana na zewnątrz w linii stóp. Wstań równomiernie z obu nóg.',
    mistakes: 'Zapadanie się kolan do środka lub odrywanie pięt od podłogi.'
  },
  'ex-p3-kb-deadlift': {
    diagram: 'kb_hinge',
    sides: 1,
    secPerRep: 4,
    ytQuery: 'kettlebell deadlift hip hinge proper form',
    setup: 'FAZA 3. Ustaw kettlebell między kostkami. Stopy na szerokość bioder, plecy całkowicie proste, barki ściągnięte w dół.',
    execution: 'Wypchnij biodra mocno w tył (ruch zawiasowy w biodrach, nie przysiad!), chwyć KB, napnij brzuch i wstań wypychając biodra w przód i spinając pośladki.',
    mistakes: 'Zaokrąglanie pleców przy 191 cm wzrostu — jeśli brakuje mobilności, postaw KB na niskim podwyższeniu.'
  },
  'ex-p4-single-calf': {
    diagram: 'calf_raise',
    sides: 1,
    secPerRep: 5,
    ytQuery: 'single leg eccentric calf raise achilles tendon rehab',
    setup: 'FAZA 4 (po pełnej zgodzie fizjoterapeuty). Stań przy ścianie z rękami do asekuracji.',
    execution: 'Na początku wspięcie wykonuj obunóż w górę, a następnie powoli (3–4s) opuszczaj się na samej lewej nodze. Z czasem przejdź do pełnego wspięcia i opuszczania jednonóż.',
    mistakes: 'Zbyt szybkie opadanie w dół lub uciekanie kostką na zewnątrz — pilnuj linii przez środek stopy i duży palec.'
  },
  'ex-p4-kb-swing': {
    diagram: 'kb_hinge',
    sides: 1,
    secPerRep: 2.2,
    ytQuery: 'two hand kettlebell swing proper form hip hinge',
    setup: 'FAZA 4 (pełna sprawność). Stań stabilnie ze stopami nieco szerzej niż barki, KB przed stopami.',
    execution: 'Dynamiczny wyprost bioder (hip snap), proste plecy, mocny wydech i spięty brzuch w górnej fazie. Ręce są tylko „linami” — cała moc idzie z pośladków i tyłu uda.',
    mistakes: 'Przysiadanie zamiast zawiasu w biodrach oraz odchylanie lędźwi w tył w górnym punkcie.'
  },
  'ex-p4-farmers-walk': {
    diagram: 'kb_hinge',
    sides: 1,
    secPerRep: 1,
    ytQuery: 'kettlebell suitcase carry farmers walk core proper form',
    setup: 'FAZA 4. Podnieś kettlebell z prostymi plecami w jedną rękę (walizka) lub w obie.',
    execution: 'Wyprostowana sylwetka, barki ściągnięte w dół, brzuch napięty (nie przechylaj się na bok!). Maszeruj pewnym, kontrolowanym krokiem przez zadany czas.',
    mistakes: 'Pochylanie tułowia w stronę ciężaru lub garbienie barków.'
  },
  // =========================================================================
  // PRZEWODNIKI KOMPLEMENTARNE v2.1 (36 zweryfikowanych filmów YT + opory + Faza 2)
  // =========================================================================
  "ex-c1-leg-hooklying-band-abd": {
    "diagram": "banded_knee_abd",
    "sides": 1,
    "secPerRep": 4,
    "ytUrl": "https://www.youtube.com/watch?v=TN_zqAIagTM",
    "ytTitle": "Hip Abduction with a Resistive Band in Hooklying",
    "ytChannel": "Ask Doctor Jo",
    "ytQuery": "hooklying hip abduction resistance band physical therapy",
    "setup": "Połóż się na plecach na karimacie z kolanami ugiętymi (pozycja hooklying). Załóż mini-band 4FIZJO (niebieski lub żółty) WYŁĄCZNIE nad kolanami. Prawą stopę postaw płasko na macie, a lewą nogę w bucie oprzyj wygodnie na niskiej poduszce lub lekko na krawędzi podeszwy buta bez żadnego wciskania stopy w podłogę.",
    "execution": "Delikatnie napnij brzuch (ustabilizuj lędźwia na macie). Na wydechu powoli rozsuń oba kolana na zewnątrz przeciw oporowi gumy, czując pracę z boku obu pośladków. Przytrzymaj 2 sekundy w otwarciu i przez 2 sekundy kontrolowanie wróć, nie pozwalając gumie gwałtownie ściągnąć kolan.",
    "mistakes": "Nie wyginaj lędźwi w łuk, nie unoś bioder z maty i nie zapieraj się lewą stopą wewnątrz buta! Jeśli czujesz napięcie w łydce zamiast w bokach pośladków, podłóż poduszkę pod lewą łydkę i zmniejsz opór gumy.",
    "variants": {
      "easier": "4FIZJO czerwona (1–3 kg) lub niebieska (3–5 kg), mniejszy zakres otwarcia kolan (ok. 10–15 cm) i pauza 1 s.",
      "harder": "4FIZJO zielona (10–15 kg) lub czarna (15–20 kg) z 3-sekundową pauzą izometryczną w maksymalnym otwarciu — albo wykonanie wariantu siedzącego na krześle (Seated Banded Hip Abduction) z lewą nogą w bucie luźno opartą na poduszce bez obciążania."
    },
    "recommendedResistance": "4FIZJO Mini Power Band: start niebieska (3–5 kg) lub żółta (5–10 kg), progresja zielona (10–15 kg) — założona ZAWSZE nad kolanami",
    "whyForProfile": "Wzmacnia pośladek średni i rotatory zewnętrzne bioder obustronnie przy pełnym odciążeniu lędźwi (kluczowe przy 191 cm wzrostu i słabszym core) oraz zerowym nacisku na lewą stopę. Zapobiega koślawieniu kolan i opadaniu miednicy (chód Trendelenburga) przy przyszłym powrocie do biegania i gry w badmintona."
  },
  "ex-c1-leg-seated-hip-flex": {
    "diagram": "seated_leg",
    "sides": 1,
    "secPerRep": 4,
    "ytUrl": "https://www.youtube.com/watch?v=6gOv516iooU",
    "ytTitle": "Seated Hip Flexion - Ask Doctor Jo",
    "ytChannel": "Ask Doctor Jo",
    "ytQuery": "seated hip flexion resistance band physical therapy march",
    "setup": "Usiądź prosto na stabilnym, twardym krześle (kolana ok. 90°). Załóż mini-band 4FIZJO (czerwony 1–3 kg) na oba uda TUŻ NAD KOLANAMI — nigdy na stopy! Prawą (zdrową) stopę postaw pewnie na podłodze, lewa noga w bucie lekko uniesiona nad podłogą lub spoczywająca bez ciężaru na poduszce. Ręce mogą delikatnie trzymać krawędź siedziska.",
    "execution": "Wyciągnij czubek głowy w górę i napnij lekko brzuch. Na wydechu powoli unieś lewe kolano pionowo w górę o 10–15 cm (rozciągając gumę względem stabilnego prawego uda). Zatrzymaj w górze na 2 sekundy, po czym powoli opuść lewą nogę z pełną kontrolą bez twardego stawiania buta.",
    "mistakes": "Nie odchylaj tułowia do tyłu i nie zaokrąglaj lędźwi (częste przy 191 cm wzrostu!). Nie pozwól, by guma zsunęła się poniżej kolana, i nie uderzaj piętą buta o ziemię na końcu ruchu.",
    "variants": {
      "easier": "Bez gumy (wykorzystując sam ciężar buta ortopedycznego) z plecami stabilnie opartymi o oparcie krzesła.",
      "harder": "4FIZJO niebieska (3–5 kg) lub żółta (5–10 kg) nad kolanami, bez opierania pleców o krzesło (aktywna stabilizacja brzucha) i 3-sekundowa pauza w górnym punkcie."
    },
    "recommendedResistance": "4FIZJO Mini Power Band: start bez gumy (sam ciężar buta ok. 1–1,5 kg) lub czerwona (1–3 kg), progresja niebieska (3–5 kg) — założona ZAWSZE nad kolanami",
    "whyForProfile": "Chroni mięsień biodrowo-lędźwiowy (iliopsoas) i prosty uda lewej nogi przed zanikiem w kątach powyżej 90° zgięcia biodra — kluczowe dla sprawnego wyprowadzania kolana podczas biegu oraz utrzymania wyprostowanej sylwetki przy 191 cm wzrostu i słabszym core."
  },
  "ex-c1-leg-side-hip-add": {
    "diagram": "side_lying",
    "sides": 2,
    "secPerRep": 4,
    "ytUrl": "https://www.youtube.com/watch?v=y4BmebZvZRE",
    "ytTitle": "Hip Adduction in Sidelying",
    "ytChannel": "Ask Doctor Jo",
    "ytQuery": "side lying hip adduction physical therapy inner thigh",
    "setup": "Na początek połóż się na LEWYM boku na karimacie (pod biodro podłóż złożony ręcznik, by kość nie uciskała). Lewa noga w bucie wyprostowana w linii tułowia (kolano proste, stopa w bucie rozluźniona). Prawą nogę zegnij i przełóż przed lewe kolano, stawiając prawą stopę płasko na macie. Przy zmianie na prawy bok — lewą nogę w bucie połóż luźno na grubej poduszce z przodu zamiast stawiać stopę na podłodze!",
    "execution": "Napnij lekko brzuch, zablokuj kolano dolnej nogi i na wydechu unieś ją prosto w górę o ok. 15–20 cm, czując mocne napięcie po wewnętrznej stronie uda. Przytrzymaj 2 sekundy w górze i powoli opuść bez rzucania. Zrób obie strony.",
    "mistakes": "Nie przekręcaj bioder w tył na pośladek (miednica ma stać pionowo) i nie szarp nogą z zamachu. Na lewej nodze nie napinaj palców ani łydki wewnątrz buta — ruch wychodzi wyłącznie z biodra.",
    "variants": {
      "easier": "Mniejszy zakres uniesienia (5–10 cm nad matę), pauza 1 s oraz złożony ręcznik pod kością biodrową dla komfortu przy szczupłej budowie.",
      "harder": "Zatrzymanie izometryczne 3 s w najwyższym punkcie, bardzo wolne opuszczanie (3 s) lub dodanie lekkiej gumy 4FIZJO czerwonej (1–3 kg) założonej nad kolanami."
    },
    "recommendedResistance": "Masa ciała + naturalny ciężar buta ortopedycznego (przy 191 cm długa dźwignia zapewnia solidny opór; opcjonalnie 4FIZJO czerwona 1–3 kg nad kolanami)",
    "whyForProfile": "Dynamiczne (izotoniczne) uzupełnienie statycznego ściskania poduszki (`ex-adductor-squeeze`). Silne przywodziciele stabilizują miednicę w fazie podparcia w biegu oraz chronią pachwinę i kolana przed przeciążeniami w bocznych wypadach w badmintonie."
  },
  "ex-c1-leg-quadruped-fire-hydrant": {
    "diagram": "cat_cow",
    "sides": 1,
    "secPerRep": 4,
    "ytUrl": "https://www.youtube.com/watch?v=iZdJZjScmCc",
    "ytTitle": "7 Best Pelvic Stabilization Exercises",
    "ytChannel": "Ask Doctor Jo",
    "ytQuery": "quadruped fire hydrant resistance band physical therapy pelvic stabilization",
    "setup": "Wejdź w klęk podparty na karimacie: dłonie dokładnie pod barkami, kolana pod biodrami. Pod lewe kolano i górną część goleni podłóż grubą poduszkę lub złożony koc tak, aby lewy but w pozycji wyjściowej wisiał swobodnie bez kontaktu palców z podłogą. Opcjonalnie załóż lekką gumę 4FIZJO (czerwoną 1–3 kg) na oba uda TUŻ NAD KOLANAMI.",
    "execution": "Napnij brzuch (wyobraź sobie szklankę wody na dolnych plecach) i nie uginaj łokci. Utrzymując lewe kolano sztywno zgięte pod kątem ok. 90°, powoli odwieź lewe udo bokiem w górę (jak w ćwiczeniu nr 7 z filmu). Zatrzymaj na 2 sekundy czując pośladek i bardzo powoli opuść kolano nad poduszkę.",
    "mistakes": "Nie przekrzywiaj tułowia na prawą stronę i nie uginaj prawego łokcia, żeby podnieść nogę wyżej! Nie zapadaj się w lędźwiach (kluczowe przy 191 cm wzrostu) i pilnuj, by but nie zaczepiał o matę.",
    "variants": {
      "easier": "Bez mini-bandu (sam ciężar buta w zupełności wystarczy na start!), mniejszy kąt uniesienia kolana (ok. 30–40°) i dłonie ustawione nieco szerzej dla stabilności.",
      "harder": "Dodaj 4FIZJO Mini Power Band czerwoną (1–3 kg) lub niebieską (3–5 kg) nad kolanami, wydłuż pauzę do 3 s u góry albo wykonaj obie strony (pilnując, by przy unoszeniu prawej nogi lewa goleń leżała stabilnie na grubej poduszce, a lewy but wisiał w powietrzu)."
    },
    "recommendedResistance": "Start bez gumy (sam ciężar buta), progresja 4FIZJO Mini Power Band czerwona (1–3 kg) lub niebieska (3–5 kg) założona ZAWSZE nad kolanami",
    "whyForProfile": "Łączy wzmacnianie pośladka średniego i wielkiego lewej nogi z intensywną stabilizacją antyrotacyjną słabego brzucha (core) w pozycji zamkniętej dla barków — bez jakiegokolwiek obciążania lewej stopy."
  },
  "ex-c1-leg-cross-seated-kb-calf": {
    "diagram": "calf_raise",
    "sides": 1,
    "secPerRep": 6,
    "ytUrl": "https://www.youtube.com/watch?v=gIsZRWgPyic",
    "ytTitle": "Seated Calf Raise for Soleus Strength (Variation 2)",
    "ytChannel": "AMP Academy",
    "ytQuery": "seated calf raise kettlebell soleus strength physical therapy",
    "setup": "Usiądź stabilnie na krześle (kolano prawej nogi zgięte ok. 90°, prawa stopa płasko na podłodze). Lewą nogę w bucie ustaw swobodnie obok lub oprzyj luźno na poduszce — bez żadnego obciążania. Na dolną część prawego uda (tuż nad kolanem) połóż złożony ręcznik i postaw na nim kettlebell (12 kg), asekurując go pewnie obiema dłońmi.",
    "execution": "Utrzymując wyprostowane plecy, powoli (2 s) wepchnij przodostopie prawej stopy w podłogę i unieś prawą piętę maksymalnie wysoko. Zatrzymaj mocne spięcie łydki na 2 sekundy, po czym przez 3 sekundy powoli opuść piętę na ziemię.",
    "mistakes": "Nie odbijaj się dynamicznie z dołu (to ścięgno sprężynuje zamiast pracować mięśniem!), nie uciekaj kostką na zewnątrz (nacisk przez duży i drugi palec) i nigdy nie przekładaj kettlebella na lewą nogę w Fazie 1.",
    "variants": {
      "easier": "Kettlebell 8 kg, mniejsza liczba powtórzeń (10–12) i wspięcia z płaskiej podłogi.",
      "harder": "Kettlebell 16–20 kg, tempo ekscentryczne 4 sekundy w dół lub podłożenie cienkiej książki (2–3 cm) pod przodostopie wyłącznie PRAWEJ (zdrowej) stopy dla większego zakresu ruchu."
    },
    "recommendedResistance": "Kettlebell regulowany na prawym kolanie (przez złożony ręcznik): start 8–12 kg, progresja 16–20 kg (ciężka praca na zdrowej nodze maksymalizuje efekt cross-education!)",
    "whyForProfile": "Badania kliniczne nad zjawiskiem cross-education (przeniesienia korowo-rdzeniowego) dowodzą, że ciężki trening siłowy zdrowej łydki istotnie hamuje zanik siły i kontrolę nerwowo-mięśniową mięśnia płaszczkowatego (soleus) w unieruchomionej lewej nodze — a soleus to najważniejszy mięsień dla ścięgna Achillesa i biegania!"
  },
  "ex-c1-leg-cross-band-calf-press": {
    "diagram": "calf_raise",
    "sides": 1,
    "secPerRep": 5.5,
    "ytUrl": "https://www.youtube.com/watch?v=xgW2hhgjUz0",
    "ytTitle": "Ankle Plantar Flexion with Resistive Band",
    "ytChannel": "Ask Doctor Jo",
    "ytQuery": "ankle plantar flexion resistance band calf strengthening physical therapy",
    "setup": "Usiądź na karimacie z plecami opartymi o ścianę lub kanapę. Lewa noga w bucie leży spokojnie obok. PROTIP przeciw zsuwaniu: załóż na PRAWĄ (zdrową) stopę zwykły but sportowy z bieżnikiem i użyj szerszej CZARNEJ gumy KUDDA (21 mm szerokości nie roluje się tak jak wąska czerwona!) — przełóż ją przez środek podeszwy/przodostopia i owiń raz wokół dłoni.",
    "execution": "Utrzymując prawe kolano proste, wypchnij przodostopie prawej stopy mocno przed siebie (jak wciskanie ciężkiego pedału gazu) przeciw oporowi gumy. Zatrzymaj maksymalne spięcie łydki na 2 sekundy i przez 3 sekundy powoli, kontrolowanie pozwól stopie wrócić do pozycji wyjściowej.",
    "mistakes": "Uważaj, aby guma była założona głęboko pod poduszką stopy (nie na samych czubkach palców, bo może się ześlizgnąć!). Nie garb pleców i NIGDY nie wykonuj tego ćwiczenia na operowanej lewej nodze w Fazie 1.",
    "variants": {
      "easier": "KUDDA żółta (2–10 kg, ~4 kg) lub czerwona (5–15 kg, ~10 kg) przy mniejszym napięciu początkowym.",
      "harder": "KUDDA czarna (10–25 kg, ~20 kg) lub fioletowa (15–40 kg, ~27 kg), skrócenie chwytu bliżej kolana oraz 4-sekundowy powolny powrót (ekscentryka)."
    },
    "recommendedResistance": "KUDDA Power Band 208 cm: start czerwona (5–15 kg, ~10 kg), progresja czarna (10–25 kg, ~20 kg) lub fioletowa (15–40 kg, ~27 kg) — WYŁĄCZNIE na prawej (zdrowej) stopie!",
    "whyForProfile": "Idealna para dla siedzących wspięć z KB (`ex-c1-leg-cross-seated-kb-calf`): wyprostowane kolano celuje w mięsień brzuchaty łydki (gastrocnemius) zdrowej nogi z dużym oporem gumy KUDDA (10–27 kg), wysyłając silny bodziec nerwowy cross-education do obu głów mięśnia trójgłowego łydki lewej nogi — przy zerowym ryzyku równowagi."
  },
  "ex-c1-leg-cross-band-ham-curl": {
    "diagram": "seated_leg",
    "sides": 1,
    "secPerRep": 5.5,
    "ytUrl": "https://www.youtube.com/watch?v=M_dUNslNjBU",
    "ytTitle": "Seated Band Leg Curl",
    "ytChannel": "Men's Health",
    "ytQuery": "seated resistance band leg curl hamstring exercise",
    "setup": "Zaczep długą gumę KUDDA 208 cm nisko o bardzo stabilny punkt przed sobą (np. ciężką nogę stołu/kanapy lub dolny zaczep drzwiowy). Usiądź prosto na stabilnym krześle w takiej odległości, aby przy wyprostowanym prawym kolanie guma była lekko napięta. Załóż pętlę na PRAWĄ kostkę (najlepiej w skarpecie/bucie, by nie obcierała). Lewa noga w bucie spoczywa swobodnie lekko z boku.",
    "execution": "Trzymając uda równolegle i wyprostowane plecy (dłonie mogą trzymać krawędź krzesła), mocno ugnij prawe kolano, przyciągając prawą piętę pod siedzisko krzesła. Przytrzymaj 2 sekundy w pełnym spięciu tyłu uda, a następnie przez 3 sekundy powoli i z pełną kontrolą pozwól gumie wyprostować kolano.",
    "mistakes": "Nie wyginaj lędźwi, nie podrywaj prawego uda z siedziska i nie pozwalaj, by guma gwałtownie szarpała nogą do przodu. NIGDY nie zakładaj gumy na lewą nogę w Fazie 1.",
    "variants": {
      "easier": "KUDDA żółta (2–10 kg, ~4 kg) lub przysunięcie krzesła bliżej punktu zaczepu dla mniejszego wstępnego napięcia.",
      "harder": "KUDDA czerwona (5–15 kg) lub czarna (10–25 kg), odsunięcie krzesła dalej oraz powolna 4-sekundowa faza powrotu (ekscentryka)."
    },
    "recommendedResistance": "KUDDA Power Band 208 cm: start żółta (2–10 kg, ~4 kg) lub czerwona (5–15 kg, ~10 kg), progresja czarna (10–25 kg, ~20 kg) — WYŁĄCZNIE na prawej (zdrowej) nodze!",
    "whyForProfile": "Uzupełnia kluczową lukę w bazie Fazy 1: dotychczas nie było żadnego ćwiczenia siłowego na mięśnie dwugłowe uda (hamstrings). Bezpiecznie buduje siłę tylnej taśmy przez cross-education bez żadnego ryzyka podrażnienia lewego ścięgna Achillesa — fundament dla przyszłego biegania i sprintów do siatki w badmintonie."
  },
  "ex-c1-leg-cross-sit-to-stand": {
    "diagram": "seated_leg",
    "sides": 1,
    "secPerRep": 5,
    "ytUrl": "https://www.youtube.com/watch?v=u_vJD-fiGWA",
    "ytTitle": "Single Leg Squat - Ask Doctor Jo",
    "ytChannel": "Ask Doctor Jo",
    "ytQuery": "supported single leg sit to stand chair physical therapy",
    "setup": "Dosuń twarde, stabilne krzesło tyłem do ściany (nie może się przesunąć!). Ustaw się bokiem do stabilnego stołu lub blatu, abyś zawsze mógł oprzeć dłoń dla równowagi. Usiądź na przedniej połowie siedziska (przy 191 cm na start warto podłożyć twardą poduszkę), prawą stopę ustaw stabilnie pod kolanem, a lewą nogę w bucie wyprostuj lekko przed siebie w powietrzu.",
    "execution": "Napnij brzuch, pochyl prosty tułów delikatnie do przodu (nos nad prawą stopą), wciśnij całą prawą stopę w podłogę i płynnie wstań na prawej nodze (pilnując, by prawe kolano szło równo nad stopą, nie do środka). Zatrzymaj 1 sekundę w górze, a potem powoli (3 sekundy!) cofnij biodra i miękko usiądź na krześle.",
    "mistakes": "NIGDY nie opadaj bezwładnie na krzesło i NIGDY nie stawiaj lewej stopy na podłodze w odruchu łapania równowagi — zamiast tego delikatnie dotknij dłonią blatu albo wróć pośladkami na siedzisko. Pilnuj, by prawe kolano nie zapadało się do wewnątrz.",
    "variants": {
      "easier": "Połóż twardą poduszkę / złożony koc na siedzisku (wyższe siedzisko znacznie ułatwia ruch przy 191 cm wzrostu!) i utrzymuj lekki kontakt jednej dłoni ze stołem lub ścianą.",
      "harder": "Standardowa wysokość krzesła bez pomocy dłoni (ręce skrzyżowane na klatce lub wyciągnięte przed siebie), tempo 4 s w dół, albo trzymanie Kettlebella 8 kg przy klatce (Goblet) — TYLKO gdy masz 100% stabilności!"
    },
    "recommendedResistance": "Masa ciała (start z wyższego siedziska/poduszki i lekką asekuracją ręki); progresja bez asekuracji lub z Kettlebellem 8 kg przy klatce",
    "whyForProfile": "Najsilniejszy funkcjonalny bodziec cross-education dla mięśnia czworogłowego i pośladków zdrowej prawej nogi — jednocześnie chroni zdrową nogę przed przeciążeniem w okresie chodzenia o kulach i utrzymuje wzorzec jednonóż pod przyszły powrót do biegania."
  },
  "ex-c1-mcgill-curlup": {
    "diagram": "mcgill_curlup",
    "sides": 1,
    "secPerRep": 11,
    "ytUrl": "https://www.youtube.com/watch?v=2_e4I-brfqs",
    "ytTitle": "The 3 Best Core Exercises — McGill Big 3 (Squat University)",
    "ytChannel": "Squat University",
    "ytUrl2": "https://www.youtube.com/watch?v=Woz8RYQnbhU",
    "ytTitle2": "McGill Curl-Up — szczegółowe omówienie techniki i szyi",
    "ytQuery": "mcgill curl up squat university neck pain fix",
    "setup": "Połóż się na plecach. Prawą nogę ugnij ok. 90°, lewa w bucie prosta i luźna. Wsuń dłonie pod naturalny łuk lędźwi (UWAGA PRZY URAZIE KARKU: jeśli szyja boli, połóż JEDNĄ dłoń pod lędźwiami, a DRUGĄ lekko podeprzyj tył głowy!).",
    "execution": "1) NAJPIERW mocno dociśnij język do podniebienia (odciąża przednie mięśnie szyi!) i napnij brzuch w 360° jak twardy pancerz PRZED oderwaniem głowy. 2) Unieś głowę, szyję i łopatki jako jeden sztywny blok zaledwie o 1–2 cm (łokcie też lekko unoszą się z maty!). 3) Trzymaj 8 sekund oddychając płytko za „pancerzem” brzucha. Jeśli mimo tego czujesz kark — pomiń i zrób Martwego Robaka lub Deskę bokiem!",
    "mistakes": "Nie rób wysokiego „brzuszka” i nie przyciągaj brody do klatki (przeciąża szyję)! Nie spłaszczaj lędźwi na siłę w dłonie i nie wstrzymuj oddechu podczas 8-sekundowego utrzymania.",
    "variants": {
      "easier": "Skróć czas utrzymania w górze do 5 sekund i zostaw łokcie lekko oparte na macie (nie odrywaj ich od podłoża) — zmniejsza to dźwignię na szyję i górną część brzucha.",
      "harder": "Unieś łokcie ok. 2 cm nad matę podczas utrzymania 10 s lub zastosuj schemat piramidy McGilla: 6–4–2 powtórzenia po 10 s z 30 s przerwy i świadomym, mocniejszym usztywnieniem brzucha (bracing)."
    },
    "recommendedResistance": "Masa ciała (izometria 8–10 s; bez dodatkowego obciążenia)",
    "whyForProfile": "Jedno z 3 ćwiczeń protokołu McGill Big 3. Dla mężczyzny 54 l., 191 cm ze słabym core buduje wytrzymałość przedniej ściany brzucha bez zgniatania dysków lędźwiowych (w przeciwieństwie do klasycznych brzuszków), przygotowując sztywny tułów pod przyszłe bieganie i badmintona przy 100% ochronie lewego Achillesa."
  },
  "ex-c1-bird-dog": {
    "diagram": "bird_dog",
    "sides": 2,
    "secPerRep": 7,
    "ytUrl": "https://www.youtube.com/watch?v=hdpz4dkUZM8",
    "ytTitle": "Bird Dog",
    "ytChannel": "Born Fitness",
    "ytQuery": "bird dog exercise proper form mcgill physical therapy",
    "setup": "Wejdź w klęk podparty na karimacie: dłonie dokładnie pod barkami, kolana pod biodrami. Pod lewe kolano i goleń podłóż grubą poduszkę/złożony koc, aby sztywny but ortopedyczny zwisał luźno bez dotykania palcami podłogi. Ustaw kręgosłup neutralnie i wzrok skieruj w matę.",
    "execution": "Napnij lekko brzuch (wyobraź sobie szklankę wody na dolnych plecach). Powoli wysuń prawą rękę przed siebie (kciuk w górę) oraz wyprostuj lewą nogę w tył na długość (nie wysoko w sufit!). Zatrzymaj 4 sekundy bez obrotu bioder, wróć powoli z pełną kontrolą i wykonaj ruch przeciwną parą (lewa ręka + prawa noga).",
    "mistakes": "Zbyt wysokie zadzieranie nogi powodujące zapadanie lędźwi, kołysanie miednicą na bok (zwłaszcza przy cięższym bucie ortopedycznym) oraz opieranie czubka lewego buta o podłogę.",
    "variants": {
      "easier": "Unoszenie wyłącznie samych rąk naprzemiennie (oba kolana cały czas oparte bezpiecznie na macie/poduszce) lub tylko lekkie wysuwanie nogi tuż nad podłogą bez unoszenia jej do poziomu biodra.",
      "harder": "Wydłuż pauzę izometryczną w pełnym wyproście do 8 sekund (z zaciśniętą pięścią dłoni wyciągniętej w przód) lub załóż lekką gumę 4FIZJO Mini Power Band (czerwona 1–3 kg) na nadgarstki, by mocniej aktywować obręcz barkową."
    },
    "recommendedResistance": "Masa ciała (progresja: Mini Power Band 4FIZJO czerwona 1–3 kg wokół nadgarstków)",
    "whyForProfile": "Kluczowe ćwiczenie McGill Big 3 budujące krzyżową stabilizację tułowia (mięsień wielodzielny, pośladki i poprzeczny brzucha). Przy 191 cm wzrostu uczy kontroli długiej dźwigni kończyn bez przeprostu lędźwi — bezcenna baza przed powrotem do biegania i wykroków w badmintonie."
  },
  "ex-c1-band-woodchop": {
    "diagram": "band_woodchop",
    "sides": 2,
    "secPerRep": 4,
    "ytUrl": "https://www.youtube.com/watch?v=pAplQXk3dkU",
    "ytTitle": "How To: Oblique Twist \"Wood Chopper\" (LF CAble)",
    "ytChannel": "Eric Cressey",
    "ytQuery": "seated resistance band woodchop high to low core obliques",
    "setup": "Zaczep długą gumę KUDDA 208 cm (żółtą na start) wysoko nad linią głowy (np. kotwa drzwiowa na górnej krawędzi solidnych drzwi lub wysoki hak). Ustaw stabilne krzesło bokiem do zaczepu w takiej odległości, by guma była już lekko napięta. Usiądź wysoko, klatka otwarta, miednica przyklejona do krzesła, lewa stopa w bucie spoczywa luźno.",
    "execution": "Chwyć gumę oburącz (ramiona niemal proste, łokcie miękkie). Napnij brzuch i na wydechu przeciągnij dłonie po przekątnej w dół i w bok w stronę przeciwległego biodra, obracając klatkę piersiową i wzrok za dłońmi. Zatrzymaj na 1 s i bardzo wolno (3 s) kontrolowanie wróć do góry. Po serii zmień bok.",
    "mistakes": "Nie szarp gumą i nie pozwól, by guma gwałtownie cofnęła Twój tułów! Nie garbić pleców, nie zginać lędźwi i nie odrywać pośladków ani nie zapierać się lewą stopą.",
    "variants": {
      "easier": "Usiądź bliżej punktu zaczepu na żółtej gumie KUDDA (2–10 kg) i skróć zakres ruchu (dłonie kończą na wysokości środka brzucha), skupiając się na sztywnej miednicy.",
      "harder": "Przejdź na czerwoną gumę KUDDA (5–15 kg) lub dodaj 2-sekundową pauzę izometryczną w dolnym punkcie skosu oraz bardzo wolny, 4-sekundowy powrót ekscentryczny."
    },
    "recommendedResistance": "Power Band KUDDA 208 cm: żółta (2–10 kg, ~4 kg) na start; progresja: czerwona (5–15 kg, ~10 kg)",
    "whyForProfile": "Wzmacnia mięśnie skośne brzucha i kontrolowaną rotację/antyrotację tułowia po przekątnej — dokładnie ten wzorzec napędza smecz i drive w badmintonie! Pozycja siedząca całkowicie odciąża lewego Achillesa i blokuje kompensacje z bioder."
  },
  "ex-c1-kb-bottoms-up-hold": {
    "diagram": "kb_bottoms_up",
    "sides": 2,
    "secPerRep": 1,
    "ytUrl": "https://www.youtube.com/watch?v=UpBzi0HIdAI",
    "ytTitle": "EricCressey.com: Coaching Up the Bottoms-up Kettlebell Carry",
    "ytChannel": "Eric Cressey",
    "ytQuery": "seated bottoms up kettlebell hold shoulder stability rotator cuff",
    "setup": "Usiądź prosto na przedniej części stabilnego krzesła (plecy nie dotykają oparcia), lewa noga w bucie swobodnie z przodu — w Fazie 1 wykonujemy wyłącznie wariant SIEDZĄCY (film pokazuje identyczny chwyt i pozycję rack 90° na stojąco, u nas bez chodzenia i bez obciążania lewej stopy!). Ustaw kettlebell na 8 kg. Podnieś go oburącz i ustaw w jednej dłoni dnem do góry (kula w sufit), łokieć zgięty 90° na wysokości dolnych żeber, przedramię idealnie pionowo.",
    "execution": "Zaciśnij dłoń bardzo mocno na uchwycie (zjawisko iradiacji napina przedramię, bark i core). Ściągnij łopatkę lekko w dół i do tyłu, wyprostuj kręgosłup (nie przechylaj się w bok!) i utrzymaj nieruchomy kettlebell przez 20 sekund, oddychając spokojnie nosem. Opuść oburącz i zmień rękę.",
    "mistakes": "Nie wyginaj nadgarstka w tył (nadgarstek musi być przedłużeniem przedramienia), nie unoś barku do ucha i nie odchylaj tułowia na stronę przeciwną dla przeciwwagi.",
    "variants": {
      "easier": "Skróć czas utrzymania do 12–15 s i lekko asekuruj bok kuli opuszkami palców drugiej dłoni (bez podtrzymywania ciężaru), aby wyczuć balans i neutralny nadgarstek.",
      "harder": "Wydłuż trzymanie do 30 s na stronę albo z pozycji utrzymania wykonuj bardzo wolne, krótkie wyciskania na 10–15 cm w górę z pełną kontrolą kuli (Seated Bottoms-Up Micro-Press)."
    },
    "recommendedResistance": "Kettlebell regulowany 8 kg (zacznij zawsze od najniższego ciężaru — kluczowa jest stabilizacja, nie masa)",
    "whyForProfile": "Fenomenalne ćwiczenie 3-w-1 pod profil 54 l. / 191 cm / badminton: 1) jednostronny ciężar bez oparcia pleców zmusza głębokie mięśnie core do anty-zgięcia bocznego; 2) niestabilny środek ciężkości wymusza centrowanie głowy kości ramiennej przez stożek rotatorów; 3) buduje siłę chwytu i stabilizację nadgarstka pod rakietę badmintonową."
  },
  "ex-c1-band-chest-press": {
    "diagram": "band_chest_press",
    "sides": 1,
    "secPerRep": 3.5,
    "ytUrl": "https://www.youtube.com/watch?v=Rn-hf5iauTc",
    "ytTitle": "How To Do Chest Press With Resistance Band | Chest Workout",
    "ytChannel": "Fitness My Life",
    "ytQuery": "seated resistance band chest press proper form chair",
    "setup": "Przełóż czerwoną gumę KUDDA 208 cm za oparciem solidnego krzesła (lub zaczep na wysokości klatki za sobą) i przełóż ramiona tak, by guma biegła pod pachami lub na linii połowy klatki. Usiądź prosto, stopy swobodnie na podłodze (bez zapierania się lewą stopą), brzuch lekko napięty.",
    "execution": "Ustaw dłonie na wysokości klatki, łokcie pod kątem ok. 45° względem tułowia (nie na wysokości uszu!). Na wydechu wyciśnij dłonie płynnie przed siebie prawie do pełnego wyprostu łokci, zatrzymaj na 1 s mocno napinając klatkę, a potem przez 3 s kontroluj powrót.",
    "mistakes": "Nie unoś barków do uszu, nie rozchylaj łokci pod kątem 90° i nie pozwól, aby guma „szarpnęła” łokcie głęboko za linię pleców (ryzyko podrażnienia przodu barku).",
    "variants": {
      "easier": "Użyj żółtej gumy KUDDA (2–10 kg) lub cofnij krzesło bliżej zaczepu, zmniejszając napięcie wstępne.",
      "harder": "Przejdź na czarną gumę KUDDA (10–25 kg) albo wykonuj wyciskanie naprzemienne jednorącz (Single-Arm Seated Band Chest Press), co mocno dokłada pracę antyrotacyjną brzucha."
    },
    "recommendedResistance": "Power Band KUDDA 208 cm: czerwona (5–15 kg, ~10 kg) na start; progresja: czarna (10–25 kg, ~20 kg)",
    "whyForProfile": "Buduje tonus i siłę klatki piersiowej, przednich barków oraz tricepsów z przyjaznym dla 54-letnich stawów oporem progresywnym (najmniejsze napięcie w rozciągnięciu barku, największe w pełnym wyproście). Przy 191 cm wymaga stabilnego core, by oparcie nie odpychało żeber w przód."
  },
  "ex-c1-serratus-punch": {
    "diagram": "serratus_punch",
    "sides": 2,
    "secPerRep": 4,
    "ytUrl": "https://www.youtube.com/watch?v=EA2DVgQ_J_U",
    "ytTitle": "Serratus Punches Supine",
    "ytChannel": "Ask Doctor Jo",
    "ytQuery": "supine serratus punch physical therapy scapular protraction",
    "setup": "Połóż się na plecach na karimacie: prawa noga ugięta (stopa na macie dla neutralnych lędźwi), lewa w bucie wyprostowana i rozluźniona. Podnieś KB 8 kg oburącz i wyprostuj jedną rękę pionowo nad barkiem (lub użyj żółtej gumy KUDDA poprowadzonej pod górną częścią pleców, trzymając oba końce w dłoniach).",
    "execution": "Nie zginając łokcia ani na milimetr, wypchnij ramię pionowo w stronę sufitu, odrywając delikatnie łopatkę od karimaty (jakbyś chciał dotknąć sufitu kostkami dłoni). Przytrzymaj 2 sekundy w najwyższym punkcie, po czym powoli opuść łopatkę na podłogę.",
    "mistakes": "Nie podciągaj barku w stronę ucha (praca kaptura zamiast zębatego), nie zginaj łokcia i nie odrywaj głowy ani lędźwi od maty.",
    "variants": {
      "easier": "Wykonuj ćwiczenie z samą żółtą gumą KUDDA (2–10 kg) pod górną częścią pleców (lub bez ciężaru), ucząc się czystego ruchu łopatki bez zginania łokcia.",
      "harder": "Zwiększ kettlebell do 10–12 kg albo wykonuj ruch w lekkim skosie za głowę (ok. 110–120° zgięcia barku) przy mocno wciśniętych lędźwiach, co mocniej angażuje dolne włókna zębatego przedniego."
    },
    "recommendedResistance": "Kettlebell 8 kg (jednorącz) LUB Power Band KUDDA żółta (2–10 kg) przełożona pod plecami (oburącz)",
    "whyForProfile": "Mięsień zębaty przedni (serratus anterior) to najważniejszy stabilizator łopatki przy uderzeniach nad głową w badmintonie i klucz do uniknięcia zespołu ciasnoty podbarkowej po 50. roku życia. Leżenie całkowicie eliminuje obciążenie nogi i ryzyko przeciążenia lędźwi."
  },
  "ex-c1-band-triceps-pushdown": {
    "diagram": "band_triceps_pushdown",
    "sides": 1,
    "secPerRep": 3.5,
    "ytUrl": "https://www.youtube.com/watch?v=tdJunCgoyWA",
    "ytTitle": "Build Big Triceps with Bands (NO WEIGHTS!)",
    "ytChannel": "ATHLEAN-X™",
    "ytQuery": "seated resistance band triceps pushdown proper form",
    "setup": "Zaczep żółtą lub czerwoną gumę KUDDA 208 cm wysoko (górna krawędź drzwi z kotwą lub stabilny drążek/hak). Usiądź prosto na krześle przodem do zaczepu, brzuch lekko napięty, lewa stopa w bucie spoczywa luźno. Chwyć gumę oburącz chwytem neutralnym i przyklej łokcie do boków żeber.",
    "execution": "Utrzymując ramiona całkowicie nieruchome przy tułowiu, wyprostuj łokcie w dół aż przedramiona ustawią się pionowo, a w dolnym punkcie lekko rozsuń dłonie na zewnątrz dla maksymalnego spięcia tricepsów (pauza 1 s). Powoli (3 s) ugnij łokcie do ok. 90°.",
    "mistakes": "Nie wypychaj łokci do przodu ani nie kołysz tułowiem, by „dobić” ruch. Barki muszą pozostać opuszczone daleko od uszu.",
    "variants": {
      "easier": "Chwyć żółtą gumę KUDDA (2–10 kg) niżej (większy luz) i wykonuj po 12 spokojnych powtórzeń z naciskiem na brak ruchu barków.",
      "harder": "Przejdź na czerwoną gumę KUDDA (5–15 kg) albo wykonuj prostowanie jednorącz (Single-Arm Band Triceps Pushdown) na żółtej gumie, co niweluje asymetrię między ręką grającą a niegrającą."
    },
    "recommendedResistance": "Power Band KUDDA 208 cm: żółta (2–10 kg, ~4 kg) na start; progresja: czerwona (5–15 kg, ~10 kg)",
    "whyForProfile": "Uzupełnia istniejący wyprost nad głową z KB o kąt neutralny dla barku (mocniejsza praca głowy bocznej tricepsa i ścięgna prostownika łokcia). Kluczowe dla dynamicznego wyprostu ręki przy smeczu i clearze w badmintonie oraz ochrony łokcia po 50-tce."
  },
  "ex-c1-band-lat-pulldown": {
    "diagram": "band_lat_pulldown",
    "sides": 1,
    "secPerRep": 4,
    "ytUrl": "https://www.youtube.com/watch?v=GXpIVQZG_AE",
    "ytTitle": "Mini band lat pulldown",
    "ytChannel": "Allie Smith",
    "ytQuery": "seated resistance band lat pulldown back workout proper form",
    "setup": "Usiądź prosto na stabilnym krześle, schowaj dolne żebra (napnij lekko brzuch), lewa stopa w bucie luźno na podłodze. Wybierz wariant: (A) bez zaczepu — załóż Mini Power Band 4FIZJO (żółta/zielona) na nadgarstki i unieś ręce nad głowę; lub (B) z zaczepem — zahacz KUDDA (czerwona/czarna) o górę drzwi i usiądź przodem.",
    "execution": "Zainicjuj ruch opuszczając łopatki w dół (daleko od uszu!), a następnie ściągnij łokcie w dół i lekko do przodu w stronę dolnych żeber, tworząc z ramion kształt litery „W”. Przytrzymaj mocne spięcie pleców przez 2 sekundy i powoli (3 s) wróć rękami nad głowę.",
    "mistakes": "Nie wyginaj lędźwi w łuk przy unoszeniu rąk w górę, nie ciągnij szyją/głową do przodu i nie pozwól, aby barki unosiły się wysoko do uszu w fazie powrotu.",
    "variants": {
      "easier": "Wersja bez zaczepu z niebieską gumą 4FIZJO (3–5 kg) na nadgarstkach lub zaczepiona żółta guma KUDDA (2–10 kg) — mniejszy opór pozwala skupić się na opuszczaniu łopatek bez szarpania karku.",
      "harder": "Użyj czarnej gumy KUDDA (10–25 kg) z wysokim zaczepem i wykonuj ściąganie jednorącz z 2-sekundowym dopięciem w dole, pilnując idealnie pionowego tułowia."
    },
    "recommendedResistance": "Z zaczepem górnym: Power Band KUDDA czerwona (5–15 kg) lub czarna (10–25 kg); wersja bez zaczepu (nad głową): Mini Power Band 4FIZJO żółta (5–10 kg) lub zielona (10–15 kg)",
    "whyForProfile": "W dotychczasowej bazie całkowicie brakowało ciągnięcia pionowego (vertical pull)! Ściąganie z góry równoważy Z-Press i pompki, wzmacnia najszerszy grzbietu oraz dolny czworoboczny, prostuje sylwetkę 191 cm i buduje siłę potrzebną do dynamicznych uderzeń znad głowy w badmintonie."
  },
  "ex-c1-band-face-pull": {
    "diagram": "band_face_pull",
    "sides": 1,
    "secPerRep": 4,
    "ytUrl": "https://www.youtube.com/watch?v=JBpj9-3tP0c",
    "ytTitle": "How To Do Face Pull With Resistance Band (W domu z gumą)",
    "ytChannel": "Fitness My Life",
    "ytUrl2": "https://www.youtube.com/watch?v=AlTGQrDOd98",
    "ytTitle2": "Banded Face Pulls Tutorial — Proper Form & Technique",
    "ytQuery": "resistance band face pull at home no anchor proper form",
    "setup": "WERSJA 1 (z kotwą w drzwiach po stronie zawiasów lub klamką): zaczep gumę KUDDA na wysokości klatki/twarzy i usiądź przodem na krześle tak, by na prostych rękach guma była już lekko napięta. WERSJA 2 (bez żadnego zaczepu — w siadzie na macie): zahacz środek gumy o PRAWĄ (zdrową) stopę w bucie sportowym, SKRZYŻUJ oba końce gumy w literę X (prawa ręka trzyma lewy koniec, lewa prawy) i odchyl prosty tułów o ~15° w tył!",
    "execution": "Przyciągnij dłonie w stronę czoła i uszu, prowadząc łokcie szeroko i wysoko oraz rotując kciuki na zewnątrz (jak do pozy „podwójnego bicepsa” — w końcówce dłonie mają być na równi lub ZA łokciami!). Zatrzymaj mocne spięcie między łopatkami i z tyłu barków przez 2 s, potem wolno (3 s) wróć.",
    "mistakes": "Ciągnięcie samych łokci do tyłu z dłońmi zwisającymi z przodu (rotacja wewnętrzna — błąd pokazany w filmie!), unoszenie barków do uszu oraz odchylanie tułowia w tył z lędźwi.",
    "variants": {
      "easier": "Usiądź bliżej punktu zaczepu na żółtej gumie KUDDA (2–10 kg) i skup się na czystym wyprzedzaniu łokci przez dłonie (kciuki wskazują wyraźnie za plecy).",
      "harder": "Przejdź na czerwoną gumę KUDDA (5–15 kg) albo w końcowej fazie Face Pulla (z rękami w rotacji zewnętrznej) dodaj płynny wyprost rąk w kształt litery „Y” nad głowę (Face Pull + Overhead Press)."
    },
    "recommendedResistance": "Power Band KUDDA 208 cm: żółta (2–10 kg, ~4 kg) na start; progresja: czerwona (5–15 kg, ~10 kg)",
    "whyForProfile": "Numer 1 w prewencji kontuzji barku dla graczy badmintona i mężczyzn po 50. roku życia! Jednocześnie wzmacnia tylny akton barków, rotatory zewnętrzne i mięśnie równoległoboczne, skutecznie odwracając zaokrąglenie pleców od siedzenia i chodzenia o kulach."
  },
  "ex-c1-mini-band-ext-rot": {
    "diagram": "mini_band_ext_rot",
    "sides": 1,
    "secPerRep": 4,
    "ytUrl": "https://www.youtube.com/watch?v=_UvmPNGtlPM",
    "ytTitle": "Shoulder External Rotation with a Resistive Band",
    "ytChannel": "Ask Doctor Jo",
    "ytQuery": "seated shoulder external rotation mini band rotator cuff physical therapy",
    "setup": "Usiądź prosto na krześle, otwórz lekko klatkę, lewa noga w bucie swobodnie. Zegnij łokcie pod kątem 90° blisko boków tułowia (włóż cienki zwinięty ręcznik między łokieć a żebra, by pilnować pozycji). Załóż czerwoną gumę 4FIZJO Mini Power Band (1–3 kg) na nadgarstki/dłonie, kciuki skierowane w górę.",
    "execution": "Nie odrywając łokci od ręczników, obróć przedramiona na zewnątrz rozciągając gumę na boki (poczujesz głębokie, punktowe pieczenie z tyłu barku). Zatrzymaj 2 sekundy w końcowym zakresie i powoli (3 s) wróć do pozycji wyjściowej.",
    "mistakes": "Odrywanie łokci od boków tułowia, wyginanie nadgarstków na zewnątrz (zamiast obrotu całej kości ramiennej), unoszenie barków lub dobieranie zbyt twardej gumy (żółta/zielona 4FIZJO to tu za dużo!).",
    "variants": {
      "easier": "Wykonuj rotację jednorącz (druga ręka trzyma nieruchomo pętlę na wysokości pępka) na czerwonej gumie 4FIZJO (1–3 kg), aby maksymalnie odizolować każdą stronę.",
      "harder": "Przejdź na niebieską gumę 4FIZJO (3–5 kg) albo po otwarciu przedramion na zewnątrz utrzymaj napięcie gumy i powoli unieś ręce na wysokość barków (External Rotation Lift-Off)."
    },
    "recommendedResistance": "Mini Power Band 4FIZJO: czerwona (1–3 kg) na start; progresja: niebieska (3–5 kg) — NIGDY zbyt ciężka guma!",
    "whyForProfile": "Bezpośrednio wzmacnia mięsień podgrzebieniowy i obły mniejszy (stożek rotatorów), które hamują ramię po każdym mocnym smeczu w badmintonie! Dla 54-letniego sportowca to najtańsze i najskuteczniejsze ubezpieczenie barku przed kontuzją."
  },
  "ex-c1-seated-iyt-scapula": {
    "diagram": "seated_iyt",
    "sides": 1,
    "secPerRep": 10,
    "ytUrl": "https://www.youtube.com/watch?v=MorP7xmdOac",
    "ytTitle": "Shoulder Exercises - I's, Y's, & T's",
    "ytChannel": "The Stone Clinic",
    "ytQuery": "seated scapular I Y T exercise lower trapezius physical therapy",
    "setup": "Usiądź stabilnie na krześle, stopy luźno (bez obciążania lewej stopy). Utrzymując całkowicie proste plecy i napięty brzuch, pochyl tułów o 30–40° do przodu. Opuść ręce w dół, wyprostuj łokcie i ustaw kciuki skierowane w górę/na zewnątrz.",
    "execution": "Bez szarpania i bez unoszenia barków do uszu: 1) Unieś ramiona szeroko w boki (litera T), ściągnij łopatki na 2 s i opuść; 2) Unieś ramiona pod kątem 45° (litera Y), przytrzymaj 2 s i opuść; 3) Unieś ramiona prosto w linii uszu (litera I), przytrzymaj 2 s i opuść. To jeden pełny cykl.",
    "mistakes": "Nie unoś ramion zamachem tułowia, nie zadzieraj głowy (patrz skośnie w podłogę przed sobą) i nie pozwól, aby górny kaptur przejął pracę (barki zawsze daleko od uszu!).",
    "variants": {
      "easier": "Wykonuj bez gumy i z mniejszym pochyleniem tułowia (ok. 20°) albo rób w jednej serii wyłącznie litery T i Y (pomijając najtrudniejsze I, jeśli czujesz spięcie karku).",
      "harder": "Załóż lekką gumę 4FIZJO Mini Power Band (czerwona 1–3 kg) na nadgarstki, utrzymując lekkie rozciągnięcie gumy podczas unoszenia do pozycji I oraz Y, albo wydłuż pauzę w górze do 3 sekund."
    },
    "recommendedResistance": "Na start masa ciała (same ramiona w wolnym tempie); progresja: Mini Power Band 4FIZJO czerwona (1–3 kg) na nadgarstkach",
    "whyForProfile": "Wzmacnia mięsień czworoboczny dolny i środkowy — najczęściej osłabione u wysokich osób (191 cm) i absolutnie krytyczne dla zdrowej mechaniki łopatki podczas serwisu oraz smeczu w badmintonie. Wersja siedząca jest w 100% przyjazna dla lewej nogi w bucie."
  },
  "ex-c1-leg-thomas-hip-flexor": {
    "diagram": "supine_leg",
    "sides": 2,
    "secPerRep": 1,
    "ytUrl": "https://www.youtube.com/watch?v=7bRaX6M2nr8",
    "ytTitle": "Hip Flexor Stretches",
    "ytChannel": "Ask Doctor Jo",
    "ytQuery": "thomas stretch edge of bed hip flexor physical therapy",
    "setup": "Usiądź stabilnie na samym brzegu łóżka lub twardej kanapy (wysokość taka, by zwisająca stopa nie uderzała o podłogę — przy 191 cm wybierz wyższe łóżko). Chwyć oburącz ZA UDO jedną nogę, przyciągnij kolano w stronę klatki i powoli połóż się na plecach. Druga noga (rozciągana) swobodnie zwisa od połowy uda poza krawędzią łóżka.",
    "execution": "Utrzymując dolny odcinek pleców całkowicie płasko na materacu (nie puszczaj przyciągniętego kolana!), pozwól, aby grawitacja łagodnie opuściła zwisające udo w dół, otwierając przód biodra. Oddychaj wolno i głęboko przeponą przez 35 sekund. Następnie ostrożnie wciągnij zwisającą nogę na łóżko i zmień stronę. Z filmu wykonuj TYLKO wariant na krawędzi łóżka!",
    "mistakes": "Nie pozwalaj na oderwanie lędźwi od łóżka (jeśli plecy się wyginają, mocniej przytul górne udo do klatki). Nie ciągnij dłońmi za but ani stopę i nie wstawaj gwałtownie na lewą nogę po zakończeniu serii!",
    "variants": {
      "easier": "Jeśli zwis lewej nogi w bucie daje zbyt mocne ciągnięcie w przodzie uda, podłóż pod prawy/lewy pośladek mniejsze przesunięcie za krawędź (więcej uda zostaje na kanapie).",
      "harder": "Delikatnie napnij pośladek zwisającej nogi na 5 sekund (aktywna relaksacja zginacza biodra), po czym rozluźnij głębiej na wydechu, utrzymując lędźwia przyklejone do materaca."
    },
    "recommendedResistance": "Masa ciała i grawitacja (na lewej nodze naturalny ciężar buta delikatnie pogłębia otwarcie biodra — bez żadnego ciągnięcia za stopę!)",
    "whyForProfile": "5,5 tygodnia siedzenia w bucie i poruszania się o kulach silnie skraca zginacze bioder (iliopsoas i prosty uda), co przy wzroście 191 cm i słabym brzuchu wywołuje przodopochylenie miednicy i bóle lędźwi. Pozycja Thomasa rozciąga przód biodra bez klękania, bez obciążania stopy i bez żadnego ryzyka dla ścięgna Achillesa."
  },
  "ex-c1-leg-supine-hip-ir": {
    "diagram": "figure_4",
    "sides": 2,
    "secPerRep": 6,
    "ytUrl": "https://www.youtube.com/watch?v=53tRgkZ-BEM",
    "ytTitle": "3 MUST-DO Exercises for Greater Hip Internal Rotation",
    "ytChannel": "Precision Movement",
    "ytQuery": "supine hip internal rotation mobility physical therapy",
    "setup": "Połóż się na plecach na karimacie, wciśnij delikatnie lędźwia w matę. Gdy ćwiczysz LEWE biodro: prawa stopa stoi płasko na macie (kolano ugięte), a lewe udo unieś pionowo (biodro 90°, kolano 90° w powietrzu) — możesz delikatnie podtrzymać lewe udo dłońmi tuż nad kolanem, by odciążyć wagę buta. Gdy ćwiczysz PRAWE biodro: lewa noga w bucie leży prosto i luźno na karimacie!",
    "execution": "Utrzymując kolano w jednym punkcie (kość udowa kręci się wyłącznie wokół własnej osi jak klucz w zamku!), powoli odchyl goleń i stopę na ZEWNĄTRZ od osi ciała — to jest rotacja wewnętrzna stawu biodrowego (ćwiczenie nr 2 z filmu). Zatrzymaj aktywnie na 3 sekundy w końcowym bezbolesnym zakresie (poczujesz głęboką pracę z przodu/boku biodra) i powoli wróć do centrum. Zrób obie strony.",
    "mistakes": "Nie przekrzywiaj miednicy, nie przesuwaj kolana do środka zamiast obracać kością udową i nie forsuj ruchu przez ból/kłucie w pachwinie. Pamiętaj: w Fazie 1 rób TYLKO leżącą wersję nr 2 z filmu, pomiń warianty stojące!",
    "variants": {
      "easier": "Obejmij dłońmi udo tuż nad kolanem, aby stabilnie przytrzymać pionową oś kości udowej (zmniejsza obciążenie brzucha i ciężaru buta) oraz ogranicz ruch do komfortowych 50–70% zakresu.",
      "harder": "Wykonaj bez podtrzymywania uda rękami (ręce wciśnięte w matę obok bioder dla aktywacji core) i dodaj płynne przejście do rotacji zewnętrznej (goleń do środka -> na zewnątrz) z 3-sekundową pauzą na obu końcach."
    },
    "recommendedResistance": "Masa ciała (aktywna kontrola zakresu ruchu w stawie biodrowym bez oporu zewnętrznego)",
    "whyForProfile": "Rotacja wewnętrzna biodra najszybciej sztywnieje w unieruchomieniu i bezpośrednio chroni kolano oraz ścięgno Achillesa przed kompensacjami skrętnymi podczas biegania i szybkich zmian kierunku w badmintonie."
  },
  "ex-c1-seated-thoracic-ext": {
    "diagram": "seated_thoracic_ext",
    "sides": 1,
    "secPerRep": 6,
    "ytUrl": "https://www.youtube.com/watch?v=kCoTeRB8c-g",
    "ytTitle": "Seated Thoracic Extension",
    "ytChannel": "Ask Doctor Jo",
    "ytQuery": "seated thoracic extension chair physical therapy upper back mobility",
    "setup": "Usiądź na stabilnym krześle tak, aby górna krawędź oparcia (ewentualnie wyłożona ręcznikiem) opierała się o środek pleców na wysokości dolnych kątów łopatek. Lewa noga w bucie spoczywa wygodnie. Spleć dłonie za głową podtrzymując szyję, łokcie skierowane ukośnie w przód.",
    "execution": "Napnij lekko dół brzucha (blokuje to przeprost lędźwi). Na powolnym wydechu łagodnie odchyl górną część tułowia w tył ponad krawędzią oparcia, kierując mostek i łokcie w stronę sufitu. Zatrzymaj się na 3 sekundy w przyjemnym otwarciu klatki i spokojnie wróć do pionu.",
    "mistakes": "Nie wyginaj odcinka lędźwiowego (nie odrywaj dolnych pleców mocno do przodu), nie odchylaj samej głowy w tył (dłonie stabilizują kark!) i nie rób gwałtownych szarpnięć.",
    "variants": {
      "easier": "Skrzyżuj dłonie na klatce piersiowej (zamiast za głową) i wykonuj mniejszy zakres odchylenia, skupiając się na otwarciu mostka ku sufitowi.",
      "harder": "Przesuwaj miednicę nieznacznie do przodu/tyłu co 3 powtórzenia, aby zmobilizować 2–3 różne segmenty odcinka piersiowego, lub utrzymuj otwarcie z 2 głębokimi wdechami przeponowymi."
    },
    "recommendedResistance": "Masa ciała (krzesło ze średnim oparciem + ewentualnie zwinięty ręcznik na górnej krawędzi oparcia)",
    "whyForProfile": "Okres chodzenia o kulach i dłuższego siedzenia w bucie ortopedycznym błyskawicznie usztywnia odcinek piersiowy, szczególnie przy wzroście 191 cm. Odzyskanie wyprostu piersiowego odciąża lędźwia i bezpośrednio odblokowuje pełny, bezpieczny zakres zamachu nad głową pod przyszłego badmintona."
  },
  "ex-c1-mini-band-wall-slides": {
    "diagram": "wall_slides",
    "sides": 1,
    "secPerRep": 5,
    "ytUrl": "https://www.youtube.com/watch?v=WIdjSjzNS2A",
    "ytTitle": "Serratus Wall Slides",
    "ytChannel": "The Active Life",
    "ytQuery": "serratus wall slides mini band shoulder mobility physical therapy",
    "setup": "Postaw stabilne krzesło przodem do gładkiej ściany (w odległości ok. 35–45 cm; lewa noga w bucie może być lekko z boku, by nie dotykała ściany). Załóż czerwoną gumę 4FIZJO Mini Power Band (1–3 kg) wokół nadgarstków. Oprzyj zewnętrzne krawędzie przedramion i małych palców na ścianie, łokcie na wysokości barków.",
    "execution": "Rozciągnij lekko gumę utrzymując przedramiona równolegle (łokcie nie rozjeżdżają się na boki!). Delikatnie wypchnij łopatki w przód, napnij brzuch (schowaj żebra) i na powolnym wydechu przesuwaj przedramiona w górę po ścianie w kształt lekkiego „V”. Przytrzymaj 2 s u góry bez unoszenia barków do uszu i wolno zjedź w dół.",
    "mistakes": "Nie wyginaj lędźwi w łuk, gdy ręce jadą w górę! Nie pozwól, by łokcie rozjechały się szerzej niż dłonie i nie wzruszaj ramionami w stronę szyi.",
    "variants": {
      "easier": "Wykonaj ślizgi bez gumy (lub podkładając pod przedramiona małe ręczniki/ścierki dla gładkiego poślizgu) i zatrzymaj ruch na wysokości czoła.",
      "harder": "Załóż niebieską gumę 4FIZJO (3–5 kg) na nadgarstki i na szczycie ślizgu oderwij delikatnie dłonie o 2 cm od ściany na 2 sekundy (Wall Slide Lift-Off), nie wyginając pleców."
    },
    "recommendedResistance": "Mini Power Band 4FIZJO: czerwona (1–3 kg) na start; progresja: niebieska (3–5 kg)",
    "whyForProfile": "Łączy mobilność barku nad głową z jednoczesną aktywacją zębatego przedniego i rotatorów zewnętrznych. To ulubione ćwiczenie fizjoterapeutów dla sportowców grających nad głową (badminton/tenis) — uczy płynnej rotacji łopatki w górę bez bólu barku i bez wyginania lędźwi."
  },
  "ex-c1-seated-wall-angels": {
    "diagram": "wall_angels",
    "sides": 1,
    "secPerRep": 6,
    "ytUrl": "https://www.youtube.com/watch?v=Kl-2BPBgpgo",
    "ytTitle": "Functional Fridays - Wall Angels Exercise",
    "ytChannel": "Physiologic NYC",
    "ytQuery": "seated wall angels floor angels shoulder mobility posture physical therapy",
    "setup": "Usiądź na taborecie lub krześle bez wysokiego oparcia (albo połóż się na plecach na karimacie — Floor Angels) plecami przylegając do gładkiej ściany. Lewa noga w bucie spoczywa luźno. Przyklej pośladki, łopatki i tył głowy (lekko cofnięty podbródek) do ściany, napnij lekko brzuch, by zlikwidować nadmierną przerwę w lędźwiach.",
    "execution": "Ustaw ramiona w pozycji „kaktusa” (łokcie na wysokości barków, zgięte 90°). Starając się utrzymać łokcie i grzbiety nadgarstków jak najbliżej ściany, powoli wyprostuj ręce w górę w kształt litery „Y” na spokojnym wydechu. Zatrzymaj na 2 s w najwyższym komfortowym punkcie, po czym powoli ściągnij łokcie w dół do pozycji „W”.",
    "mistakes": "Wypychanie klatki i odrywanie lędźwi od ściany, aby „oszukać” zakres barków, wysuwanie brody w przód oraz ciągnięcie rąk przez ostry ból z przodu barku (lepiej zmniejszyć zakres lub przejść na Floor Angels na macie).",
    "variants": {
      "easier": "Wersja dla sztywnych barków (Floor Angels z poduszką): połóż się na plecach, ugnij kolana (stopy na macie / poduszka pod lewą łydką), żeby dokleić lędźwia do podłogi, a pod głowę podłóż złożony ręcznik. Przesuwaj ramiona tylko od tułowia do wysokości barków (litera „W”) — NIE wciskaj ich na siłę nad głowę, jeśli odrywają się ręce lub łapią skurcze!",
      "harder": "Wykonuj Seated Wall Angels w bardzo wolnym tempie (4 s w górę, 2 s pauzy, 4 s w dół), utrzymując pełny kontakt łokci, nadgarstków i grzbietów kciuków ze ścianą przez cały zakres ruchu."
    },
    "recommendedResistance": "Masa ciała (ściana + krzesło lub wariant Floor Angels leżąc na karimacie)",
    "whyForProfile": "Rozciąga przykurczony mięsień piersiowy mniejszy i jednocześnie wzmacnia dolne stabilizatory łopatki w rotacji zewnętrznej — stanowi idealne przeciwieństwo dla pozycji siedzącej, pompek i chodzenia o kulach u osoby o wzroście 191 cm."
  },
  "ex-c2-towel-scrunches": {
    "diagram": "seated_leg",
    "sides": 1,
    "secPerRep": 4,
    "ytUrl": "https://www.youtube.com/watch?v=yELCLF0_Kvg",
    "ytTitle": "Toe Towel Crunch - Ask Doctor Jo",
    "ytChannel": "AskDoctorJo",
    "ytQuery": "toe towel crunch physical therapy intrinsic foot muscles",
    "setup": "Usiądź stabilnie na krześle (plecy proste, brzuch lekko napięty). Rozłóż mały ręcznik płasko na gładkiej podłodze (panele/płytki, nie gruby dywan). Postaw bosą lewą stopę na bliższym brzegu ręcznika tak, aby kąt w stawie skokowym NIE przekraczał 0° (kolano dokładnie nad piętą lub lekko za nią).",
    "execution": "Nie odrywając pięty od podłogi, zegnij palce i chwyć ręcznik, przesuwając go delikatnie pod stopę. Przytrzymaj napięcie podeszwy przez 2 sekundy, następnie spokojnie wyprostuj palce i rozluźnij stopę na 2 sekundy. Ruch jest wolny i kontrolowany.",
    "mistakes": "Nie szarp całą nogą, nie cofaj pięty w tył w wymuszone zgięcie grzbietowe (powyżej 0°) i nie napinaj odruchowo łydki. Jeśli łapie skurcz w podeszwie, przerwij na 30 s i rozluźnij stopę.",
    "variants": {
      "easier": "Wykonuj ćwiczenie z lekko wysuniętą do przodu stopą (staw skokowy w delikatnym zgięciu podeszwowym ~10°) na bardzo śliskiej podłodze bez dociążania ręcznika, 2 serie po 8 powt.",
      "harder": "Połóż na dalszym końcu ręcznika lekki przedmiot (np. butelkę z wodą 0,5–1 kg) jako subtelny opór dla palców, utrzymując piętę nieruchomo i zerowy ból w ścięgnie."
    },
    "recommendedResistance": "Mały ręcznik na gładkiej podłodze (masa ciała, bez dodatkowego obciążenia)",
    "whyForProfile": "Po 6+ tygodniach w sztywnym bucie ortopedycznym krótkie mięśnie stopy (zginacze palców, mięśnie łuku) ulegają szybkiemu osłabieniu. Odbudowa ich siły w pełnym odciążeniu przygotowuje lewą stopę do bezpiecznego przetaczania w chodzie, przyszłego biegania i dynamicznej pracy nóg w badmintonie.",
    "entryCriteria": "Zgoda ortopedy i fizjoterapeuty na zdejmowanie buta ortopedycznego do ćwiczeń w siadzie (zwykle po kontrolnym USG i wykluczeniu ponownego naderwania, ok. 6.–8. tydz.), zagojona blizna bez sączenia, brak bólu spoczynkowego.",
    "redFlags": "Natychmiast przerwij i skonsultuj z fizjo/lekarzem, jeśli pojawi się kłucie lub ból ścięgna Achillesa > 2–3/10, uczucie ciągnięcia wzdłuż blizny, nagły skurcz łydki promieniujący do ścięgna lub narastający obrzęk i sztywność poranna następnego dnia (> 24 h)."
  },
  "ex-c2-short-foot": {
    "diagram": "calf_raise",
    "sides": 1,
    "secPerRep": 8,
    "ytUrl": "https://www.youtube.com/watch?v=DoEIW4Y8MEo",
    "ytTitle": "Short foot exercise",
    "ytChannel": "TrackActive",
    "ytQuery": "short foot exercise foot doming physical therapy",
    "setup": "Usiądź prosto na krześle ze stopami boso na płaskiej podłodze. Kolana zgięte ok. 90°, golenie pionowo (staw skokowy dokładnie w 0°, nie cofaj stopy pod krzesło!). Poczuj kontakt pięty oraz podstawy dużego i małego palca z ziemią.",
    "execution": "Trzymając palce całkowicie długie i rozluźnione na podłodze, spróbuj delikatnie przyciągnąć przodostopie w stronę pięty (jakbyś chciał zassać środek podeszwy w górę w kształt kopuły). Poczujesz wyraźne uniesienie łuku stopy. Utrzymaj 5 sekund przy spokojnym oddechu, potem rozluźnij na 3 sekundy.",
    "mistakes": "Najczęstszy błąd to podwijanie palców jak „szpony” — wtedy pracują długie zginacze zamiast głębokich mięśni łuku. Nie odrywaj głowy I kości śródstopia (pod paluchem) od podłogi i nie przechylaj kolana na zewnątrz.",
    "variants": {
      "easier": "Skup się na subtelnym, 3-sekundowym napięciu łuku przy 30–50% siły, pomagając sobie wzrokowo (patrząc na unoszący się delikatnie wewnętrzny łuk stopy).",
      "harder": "Dopiero po zgodzie lekarza na pełne obciążanie obunóż: wykonuj Short Foot stojąc obunóż przy blacie/krześle z równym rozkładem ciężaru 50/50 (nadal przy neutralnym stawie skokowym 0°)."
    },
    "recommendedResistance": "Masa ciała w siadzie (izometria mięśni głębokich stopy)",
    "whyForProfile": "Złoty standard w rehabilitacji sportowej (E3 Rehab / protokoły biegowe): buduje tzw. „core stopy” (odwodziciel palucha i łuk podłużny), który amortyzuje siły lądowania i chroni ścięgno Achillesa przed nadmierną pronacją przy powrocie do biegania i wykroków w badmintonie.",
    "entryCriteria": "Zgoda lekarza i fizjoterapeuty na ćwiczenia bosej stopy w pozycji siedzącej bez obciążania ciężarem ciała (zwykle po kontrolnym USG i stabilnym gojeniu szwu, ok. 6.–8. tydz.).",
    "redFlags": "Przerwij natychmiast przy bólu ścięgna Achillesa > 2/10, uczuciu ciągnięcia z tyłu pięty, obrzęku wokół kostki lub nasileniu porannej sztywności ścięgna w ciągu 24 godzin po treningu."
  },
  "ex-c2-toe-yoga": {
    "diagram": "seated_leg",
    "sides": 1,
    "secPerRep": 6,
    "ytUrl": "https://www.youtube.com/watch?v=QkrwfbtUzyU",
    "ytTitle": "Toe Yoga Explained! What it's Good For and How To",
    "ytChannel": "Mobility Doc",
    "ytQuery": "toe yoga exercise big toe isolation physical therapy",
    "setup": "Usiądź prosto na krześle, bosa lewa stopa płasko na podłodze, kolano ugięte pod kątem 90° (staw skokowy neutralny 0°, zero cofania pięty w zgięcie grzbietowe). Możesz ćwiczyć równocześnie zdrową prawą stopą dla łatwiejszego efektu lustrzanego.",
    "execution": "Faza A: Utrzymując 4 mniejsze palce i piętę przyklejone do ziemi, unieś wyłącznie duży paluch w górę, zatrzymaj na 2 s i opuść. Faza B: Dociśnij mocno duży paluch do podłogi i unieś jednocześnie 4 mniejsze palce na 2 s, opuść. Powtarzaj płynnie bez pośpiechu.",
    "mistakes": "Nie przekręcaj całej kostki na boki ani nie podrywaj przodostopia w górę w zgięcie grzbietowe! Ruch odbywa się wyłącznie w stawach palców — staw skokowy i goleń pozostają całkowicie nieruchome.",
    "variants": {
      "easier": "Na początku użyj dłoni, by delikatnie przytrzymać mniejsze palce przy podłodze podczas unoszenia palucha (i odwrotnie), ucząc układ nerwowy izolowanego ruchu.",
      "harder": "Dodaj na końcu każdego cyklu delikatne rozszerzenie wszystkich palców na boki (toe splay) z utrzymaniem 2 s, a po zgodzie na FWB przenieś ćwiczenie do stania obunóż przy blacie."
    },
    "recommendedResistance": "Masa ciała w siadzie (kontrola nerwowo-mięśniowa)",
    "whyForProfile": "Paluch odpowiada za stabilność w fazie odbicia podczas chodu i biegu oraz za hamowanie w badmintonie. Po unieruchomieniu mózg „zapomina” mapę ruchową stopy — Toe Yoga bezpiecznie przywraca połączenie nerwowo-mięśniowe bez ryzyka dla ścięgna.",
    "entryCriteria": "Zgoda ortopedy i fizjoterapeuty na ćwiczenia bosej stopy w siadzie (po kontrolnym USG potwierdzającym prawidłowe gojenie ścięgna, ok. 6.–8. tydz.).",
    "redFlags": "Przerwij przy jakimkolwiek bólu w okolicy ścięgna Achillesa (> 2/10), pieczeniu lub ciągnięciu wzdłuż blizny, drętwieniu stopy lub narastającym obrzęku kostki po sesji."
  },
  "ex-c2-band-plantarflexion": {
    "diagram": "calf_raise",
    "sides": 1,
    "secPerRep": 7,
    "ytUrl": "https://www.youtube.com/watch?v=xgW2hhgjUz0",
    "ytTitle": "Ankle Plantar Flexion with Resistive Band",
    "ytChannel": "AskDoctorJo",
    "ytQuery": "ankle plantarflexion resistance band achilles rehab neutral",
    "setup": "Usiądź na karimacie z plecami podpartymi o ścianę/kanapę (ochrona lędźwi przy 191 cm). Pod dolną część lewej łydki podłóż zwinięty ręcznik, by pięta mogła swobodnie pracować bez ocierania. Przełóż długą gumę KUDDA żółtą (2–10 kg) równo przez środek przodostopia (poduszka pod palcami) i chwyć oba końce oburącz na bardzo lekkim napięciu.",
    "execution": "Startuj z pozycji neutralnej 0° (albo lekkiego zgięcia podeszwowego wg zaleceń fizjo). Powoli naciskaj przodostopiem w dół przeciw oporowi gumy (jak naciskanie pedału gazu — 2 s), przytrzymaj napięcie łydki na 2 s, a następnie przez 3 s kontrolowanie wracaj, zatrzymując stopę DOKŁADNIE w pozycji neutralnej 0°.",
    "mistakes": "KRYTYCZNY BŁĄD: puszczenie gumy tak, by pociągnęła palce w górę za linię 0° w bierne rozciąganie ścięgna Achillesa! Pilnuj też, aby guma nie zsunęła się z przodostopia (załóż skarpetkę lub trzymaj równomiernie) i nie uciekaj stopą na boki.",
    "variants": {
      "easier": "Ugnij lekko lewe kolano (ok. 30° na poduszce) — odciąża to mięsień brzuchaty łydki — i zastosuj minimalne napięcie gumy KUDDA żółtej, kończąc powrót przy 10° zgięcia podeszwowego.",
      "harder": "Zwiększ czas fazy powrotnej do 4 sekund (wolny ekscentryk do 0°, NIGDY poniżej/powyżej 0°!) lub skróć chwyt na gumie KUDDA żółtej, a po pełnej akceptacji fizjo przejdź na lekko napiętą KUDDA czerwoną (5–15 kg)."
    },
    "recommendedResistance": "KUDDA żółta (2–10 kg ~4 kg, z dużym luzem) LUB 4FIZJO czerwona (1–3 kg) na przodostopiu",
    "whyForProfile": "Po podejrzeniu ponownego naderwania kluczowa jest stopniowa, precyzyjnie dawkowana mechanotransdukcja (przebudowa włókien kolagenowych ścięgna bez jego wydłużania). Lekki opór elastyczny w bezpiecznym zakresie podeszwowym odbudowuje połączenie mięśnia brzuchatego/płaszczkowatego ze ścięgnem przed obciążaniem w staniu.",
    "entryCriteria": "Wyraźna zgoda ortopedy i fizjoterapeuty na wprowadzenie lekkiego oporu izotonicznego na ścięgno Achillesa (zwykle tyg. 7–9, po pomyślnym opanowaniu bezbolesnych `ex-p2-ankle-pumps` i `ex-p2-iso-calf` oraz kontrolnym USG wykluczającym re-rupture).",
    "redFlags": "Natychmiast przerwij, jeśli poczujesz ostry ból (> 3/10), nagłe „szarpnięcie”/pyknięcie w ścięgnie, ciągnięcie powyżej 0° przy powrocie, widoczny obrzęk lub pogorszenie porannej sztywności następnego ranka."
  },
  "ex-c2-band-inversion-eversion": {
    "diagram": "seated_leg",
    "sides": 2,
    "secPerRep": 5,
    "ytUrl": "https://www.youtube.com/watch?v=xfrncpP5ONQ",
    "ytTitle": "Ankle Eversion with Resistive Band",
    "ytChannel": "AskDoctorJo",
    "ytQuery": "ankle eversion inversion resistance band physical therapy",
    "setup": "Usiądź wygodnie na karimacie z plecami opartymi o ścianę/kanapę, pod lewą łydkę podłóż zwinięty ręcznik. Utrzymuj lewą stopę lekko skierowaną w dół (10–15° zgięcia podeszwowego — NIGDY nie podciągaj palców na siebie!). Do ewersji załóż mini-band 4FIZJO czerwony (1–3 kg) na oba przodostopia (prawa stopa służy jako kotwica). Do inwersji użyj zaczepu po lewej stronie z długą gumą KUDDA żółtą (film uzupełniający inwersji AskDoctorJo: https://www.youtube.com/watch?v=50YDq8_OA_w).",
    "execution": "EWERSJA (12 powt.): utrzymując lewe kolano i goleń nieruchomo, powoli odwracaj zewnętrzną krawędź lewej stopy na zewnątrz, zatrzymaj na 2 s i wolno (3 s) wróć. Następnie zmień ustawienie na INWERSJĘ (12 powt.): powoli ciągnij wewnętrzną krawędź lewej stopy do środka przeciw lekkiemu oporowi gumy, pauza 2 s, wolny powrót.",
    "mistakes": "Najczęstszy błąd to obracanie całej nogi w biodrze/kolanie zamiast czystego ruchu z kostki! Połóż dłoń na kolanie, by pilnować jego bezruchu, i nie dopuść do podciągnięcia palców w zgięcie grzbietowe (> 0°).",
    "variants": {
      "easier": "Wykonuj inwersję i ewersję najpierw czynnie bez gumy (lub z izometrycznym lekkim dociskiem bocznym stopy do poduszki/dłoni przez 5 s) w lekkim zgięciu podeszwowym.",
      "harder": "Przejdź z pętli 4FIZJO czerwonej (1–3 kg) na 4FIZJO niebieską (3–5 kg), wydłużając fazę kontrolowanego powrotu do 3–4 sekund przy całkowicie nieruchomym kolanie."
    },
    "recommendedResistance": "4FIZJO czerwona (1–3 kg) jako pętla między stopami LUB KUDDA żółta (2–10 kg ~4 kg) zaczepiona o bok",
    "whyForProfile": "Mięśnie strzałkowe (ewersja) i piszczelowy tylny (inwersja) to główni stabilizatorzy boczni stawu skokowego — kluczowi zarówno dla bezpiecznego zdjęcia buta, jak i dla przyszłych zwrotów bocznych w badmintonie. Praca w pozycji lekko podeszwowej jest w 100% przyjazna gojącemu się Achillesowi.",
    "entryCriteria": "Zgoda ortopedy i fizjoterapeuty na lekkie ćwiczenia oporowe stawu skokowego bez obciążania (zwykle tyg. 7–9, po kontrolnym USG i bezbolesnych ruchach czynnych).",
    "redFlags": "Natychmiast przerwij przy bólu z tyłu ścięgna Achillesa (> 2/10), ostrym kłuciu pod kostką boczną/przyśrodkową, obrzęku ścięgna lub uczuciu niestabilnego „przeskakiwania” w stawie.",
    "ytUrl2": "https://www.youtube.com/watch?v=50YDq8_OA_w",
    "ytTitle2": "Ankle Inversion with Resistive Band (Ask Doctor Jo)"
  },
  "ex-c2-weight-shifts": {
    "diagram": "calf_raise",
    "sides": 1,
    "secPerRep": 8,
    "ytUrl": "https://www.youtube.com/watch?v=B40TLKEVYuw",
    "ytTitle": "Post-op Foot and Ankle Exercises Weight Bearing in a CAM Boot",
    "ytChannel": "Flagstaff Bone & Joint",
    "ytQuery": "standing weight shifts ankle rehab cam boot physical therapy",
    "setup": "Stań przy stabilnym blacie kuchennym lub oparciu ciężkiego krzesła (przy 191 cm blat na wysokości bioder jest idealny!). W fazie buta orto załóż na prawą nogę but o zbliżonej wysokości podeszwy (np. nakładkę wyrównującą), by miednica była równa. Stopy równolegle na szerokość bioder, mięśnie brzucha lekko napięte.",
    "execution": "Trzymając ręce na blacie dla bezpieczeństwa, przesuń powoli całe biodra (nie same barki!) w stronę lewej nogi, aż poczujesz równomierny, bezbolesny nacisk przez całą podeszwę lewej stopy (w granicach dozwolonego % obciążenia). Przytrzymaj 5 sekund, oddychając spokojnie, potem płynnie wróć na prawą nogę / środek.",
    "mistakes": "Nie przechylaj samej góry ciała w bok i nie wypychaj kolana do przodu za palce (goleń pozostaje pionowo!). Nie rób nagłych, szarpanych ruchów ani nie obciążaj bosej stopy bez wyraźnej zgody lekarza.",
    "variants": {
      "easier": "Postaw lewą stopę (w bucie orto) na domowej wadze łazienkowej i kontroluj wizualnie dokładny limit (np. 20–25% masy ciała), mocniej podpierając się dłońmi o blat.",
      "harder": "Po zgodzie fizjo na FWB (100% obciążenia w bucie/obuwiu z podpiętką): przejdź do lekkiego przenoszenia ciężaru 50/50 → 60/40 na lewą nogę z oparciem tylko opuszków palców o blat, utrzymując idealnie poziome biodra."
    },
    "recommendedResistance": "Stopniowe obciążanie masą ciała (25% → 50% ciężaru ciała wg zaleceń ortopedy/fizjo)",
    "whyForProfile": "Po podejrzeniu ponownego naderwania kluczowe jest przełamanie bariery psychicznej i stopniowe przyzwyczajenie kości, stawu skokowego i ścięgna Achillesa do pionowego obciążenia bez utykania, które przy wzroście 191 cm błyskawicznie przeciąża lędźwia.",
    "entryCriteria": "Pisemna/ustna zgoda lekarza prowadzącego i fizjoterapeuty na częściowe (PWB — np. 25–50%) lub pełne (FWB) obciążanie lewej nogi w bucie orto z klinami albo w bucie sportowym z podpiętką, po pozytywnym USG.",
    "redFlags": "Przerwij natychmiast przy bólu ścięgna > 3/10, uczuciu „zapadania się” lub rozciągania z tyłu kostki, niestabilności kolana/kostki, zawrotach głowy albo narastającym obrzęku i tkliwości ścięgna po sesji."
  },
  "ex-c2-box-squat-chair": {
    "diagram": "kb_hinge",
    "sides": 1,
    "secPerRep": 5,
    "ytUrl": "https://www.youtube.com/watch?v=GIz1C3yfE1s",
    "ytTitle": "Squats with a Chair",
    "ytChannel": "AskDoctorJo",
    "ytQuery": "sit to stand chair squat physical therapy proper form",
    "setup": "Postaw stabilne krzesło tyłem przy ścianie (żeby nie odjechało!). Przy wzroście 191 cm połóż twardą poduszkę na siedzisku, by biodra były minimalnie powyżej kolan. Stopy ustaw symetrycznie na szerokość barków, lekko wysunięte do przodu — golenie pionowe (0° w kostkach!).",
    "execution": "Napnij brzuch (żebra schowane), lekko pochyl prosty tułów z bioder i wypchnij się w górę równomiernie z obu stóp (50% lewa, 50% prawa), dopinając pośladki na górze. Zatrzymaj 1 s, następnie cofając biodra w tył powoli (3 s) usiądź na krześle z pełną kontrolą.",
    "mistakes": "Nie cofaj stóp głęboko pod krzesło (to wymusza niebezpieczne zgięcie grzbietowe lewej kostki > 0°!), nie zapadaj kolan do środka i nie „spadaj” bezwładnie na krzesło pod koniec ruchu. Nie przerzucaj całego ciężaru na prawą nogę.",
    "variants": {
      "easier": "Podłóż grubą twardą poduszkę/złożony koc na siedzisko i używaj dłoni na podłokietnikach lub blacie przed sobą, aby odciążyć 20–30% masy ciała przy wstawaniu.",
      "harder": "Skrzyżuj ręce na klatce piersiowej (bez pomocy dłoni), załóż mini-band 4FIZJO niebieski (3–5 kg) nad kolana dla aktywacji pośladków i tylko delikatnie dotykaj pośladkami siedziska (touch-and-go) przy tempie 3 s w dół."
    },
    "recommendedResistance": "Masa ciała (wysokie siedzisko + asekuracja rękami wg potrzeby)",
    "whyForProfile": "Kluczowy pomost między siedzeniem a Fazą 3 (`ex-p3-goblet-squat`). Odbudowuje siłę czworogłowych i pośladków w symetrycznym wzorcu funkcjonalnym bez rozciągania ścięgna Achillesa (dzięki pionowym goleniom i wysokiemu krzesłu), jednocześnie wzmacniając stabilizację lędźwi przy 191 cm.",
    "entryCriteria": "Zgoda ortopedy i fizjoterapeuty na pełne symetryczne obciążanie obunóż (FWB w bucie orto z wyrównaniem lub w obuwiu sportowym z podpiętką), bezbolesne `ex-c2-weight-shifts` 50/50 i brak obrzęku po chodzeniu.",
    "redFlags": "Przerwij natychmiast, jeśli czujesz ciągnięcie z przodu lub z tyłu lewej kostki, ból ścięgna > 2–3/10, uciekanie ciężaru na zdrową prawą nogę z bólem lewej pięty albo ból odcinka lędźwiowego."
  },
  "ex-c2-banded-glute-bridge": {
    "diagram": "supine_bridge",
    "sides": 1,
    "secPerRep": 5,
    "ytUrl": "https://www.youtube.com/watch?v=Zr2RLjIjCN0",
    "ytTitle": "Bodyweight Knee-Banded Glute Bridge",
    "ytChannel": "Glute Lab",
    "ytQuery": "banded glute bridge mini band above knees physical therapy",
    "setup": "Załóż mini-band 4FIZJO (niebieska 3–5 kg lub żółta 5–10 kg) tuż nad kolanami. Połóż się na plecach na karimacie, stopy płasko na szerokość bioder — nie przysuwaj pięt zbyt blisko pośladków, by w górnej pozycji golenie były pionowe (staw skokowy max 0°!). Ręce wzdłuż tułowia.",
    "execution": "Lekko podwiń miednicę (przyklej lędźwia i schowaj żebra), napnij pośladki i rozpychaj kolana delikatnie na zewnątrz w opór gumy. Wypchnij biodra w górę, opierając ciężar równomiernie na obu całych stopach/piętach, zatrzymaj na 2 sekundy w prostej linii kolana–biodra–barki i przez 3 sekundy opuść na matę.",
    "mistakes": "Nie wyginaj odcinka lędźwiowego w górze (przy 191 cm łatwo przeprostować plecy zamiast dopiąć pośladki!), nie pozwól gumie ściągnąć kolan do środka i nie podciągaj palców lewej stopy mocno w górę.",
    "variants": {
      "easier": "Użyj najlżejszej gumy 4FIZJO czerwonej (1–3 kg) i unoś biodra nieco niżej, skupiając się na idealnej symetrii nacisku prawej i lewej pięty bez przeprostu pleców.",
      "harder": "Użyj gumy 4FIZJO żółtej (5–10 kg) lub zielonej (10–15 kg) i w górnym punkcie mostka wykonaj 1 dodatkowe powolne rozchylenie kolan na zewnątrz (abduction pulse) przed powolnym opuszczeniem bioder."
    },
    "recommendedResistance": "4FIZJO niebieska (3–5 kg) lub żółta (5–10 kg) założona NAD kolanami",
    "whyForProfile": "Rozszerza podstawowy mostek o jednoczesną pracę mięśnia pośladkowego średniego (stabilizacja miednicy i kolan) oraz naukę symetrycznego nacisku obiema stopami. Dla wysokiego (191 cm) zawodnika wracającego do biegania i badmintona mocne pośladki odciążają zarówno lędźwia, jak i ścięgno Achillesa.",
    "entryCriteria": "Zgoda lekarza/fizjo na częściowe obciążanie lewej stopy w leżeniu oraz bezbolesne wykonanie 3×12 klasycznego mostka obunóż (`ex-p2-double-bridge`) z równym dociskiem obu stóp.",
    "redFlags": "Przerwij natychmiast przy bólu ścięgna Achillesa lub pięty (> 2/10), skurczu łydki, ciągnięciu z tyłu kostki albo przy bólu w odcinku lędźwiowym."
  },
  "ex-c2-semi-tandem-balance": {
    "diagram": "calf_raise",
    "sides": 2,
    "secPerRep": 1,
    "ytUrl": "https://www.youtube.com/watch?v=ra7tzlPxnsQ",
    "ytTitle": "Tandem Stance - Ask Doctor Jo",
    "ytChannel": "AskDoctorJo",
    "ytQuery": "semi tandem tandem stance balance exercise physical therapy",
    "setup": "Stań bezpośrednio przy blacie kuchennym lub stabilnym oparciu krzesła (tak, by móc oprzeć obie dłonie w każdej sekundzie). Ustaw stopy w PÓŁ-TANDEM (jedna stopa wysunięta o pół długości do przodu, ok. 5–10 cm szerokości między stopami; ciężar równo 50/50). Wyprostuj sylwetkę, napnij brzuch, patrz w stały punkt na wprost.",
    "execution": "Ustabilizuj stopy (lekki kontakt „trójnogu” stopy bez podwijania palców), unieś dłonie o kilka centymetrów nad blat i utrzymuj bezruch przez 30 sekund, oddychając spokojnie. Następnie zmień nogę wysuniętą do przodu (lewa z przodu 30 s, potem prawa z przodu 30 s).",
    "mistakes": "Nie patrz w dół pod nogi (pogarsza równowagę przy 191 cm!), nie wstrzymuj oddechu i nie forsuj od razu pełnego tandemu, jeśli tracisz stabilność — nagłe „łapanie równowagi” krokiem może szarpnąć gojącym się ścięgnem!",
    "variants": {
      "easier": "Zacznij od stania obunóż ze stopami złączonymi równolegle (Romberg stance) z opuszkami palców lekko dotykającymi blatu przez 20–30 s.",
      "harder": "Przejdź do pełnego ustawienia TANDEM (pięta przedniej stopy w jednej linii przed palcami tylnej — dokładnie jak na filmie), a następnie dodaj bardzo powolne ruchy wzrokiem/głową w lewo i w prawo (nadal przy blacie!)."
    },
    "recommendedResistance": "Masa ciała (progresja bazy podparcia: wąski rozkrok → pół-tandem → tandem)",
    "whyForProfile": "Po unieruchomieniu proprioceptory (receptory czucia głębokiego) w stawie skokowym są uśpione. Stopniowa reedukacja równowagi od stania wąsko przez pół-tandem buduje szybką reakcję stabilizacyjną stawu skokowego — fundament bezpiecznego biegania i zmian kierunku w badmintonie.",
    "entryCriteria": "Zgoda lekarza i fizjoterapeuty na pełne obciążanie w obuwiu (z podpiętką wg zaleceń) lub boso na twardym podłożu, bezbolesne `ex-c2-weight-shifts` 50/50.",
    "redFlags": "Natychmiast przerwij, jeśli stracisz kontrolę i szarpniesz ścięgnem, pojawi się ból ścięgna Achillesa > 2/10, gwałtowne zmęczenie/drżenie łydki albo ból po zewnętrznej stronie kostki."
  },
  "ex-c2-wall-hip-hinge": {
    "diagram": "kb_hinge",
    "sides": 1,
    "secPerRep": 5,
    "ytUrl": "https://www.youtube.com/watch?v=PT4wLj2dbTM",
    "ytTitle": "How to do the Hip Hinge to Wall",
    "ytChannel": "Get Strong with Emily",
    "ytQuery": "wall hip hinge drill physical therapy lower back",
    "setup": "Stań tyłem do gładkiej ściany, pięty w odległości ok. 15–20 cm od ściany. Stopy równolegle na szerokość bioder, ciężar równo 50/50 na śródstopiu i piętach. Odblokuj lekko kolana (miękkie ugięcie ~15°), ściągnij łopatki i mocno zepnij brzuch (żebra w dół).",
    "execution": "Nie zmieniając kąta ugięcia kolan (golenie zostają idealnie pionowe — 0° w kostce!), wypchnij biodra prosto w tył, pochylając sztywny tułów jak drzwi na zawiasach, aż pośladki lekko dotkną ściany. Przytrzymaj 2 sekundy (napięty brzuch i delikatna praca dwugłowych uda), a następnie na wydechu wyprostuj biodra, spinając pośladki.",
    "mistakes": "Nie blokuj kolan na przeprost (ciągnie łydkę i ścięgno Achillesa!), nie garb dolnych pleców i nie pochylaj kolan do przodu jak w przysiadzie. Jeśli czujesz ciągnięcie w lewej łydce — ugnij kolana minimalnie mocniej i skróć zakres ruchu.",
    "variants": {
      "easier": "Stań bliżej ściany (ok. 10–12 cm) i ugnij kolana odrobinę mocniej (15–20°), by całkowicie odciążyć łydkę i łatwo wyczuć ruch samych bioder bez zaokrąglania pleców.",
      "harder": "Odsuń stopy o dodatkowe 5 cm od ściany, trzymaj dłonie skrzyżowane na klatce (lub trzymaj przy mostku lekki kettlebell 8 kg jako obciążenie core — wyłącznie po pełnym opanowaniu techniki bez ciężaru i bez bólu lędźwi!)."
    },
    "recommendedResistance": "Masa ciała (opcjonalnie kij od miotły na plecach do kontroli prostej linii kręgosłupa)",
    "whyForProfile": "Przy wzroście 191 cm i słabszym core nauka perfekcyjnego wzorca hip hinge bez obciążenia chroni kręgosłup lędźwiowy na lata i bezpośrednio przygotowuje do Fazy 3 (`ex-p3-kb-deadlift`) oraz Fazy 4 (`ex-p4-kb-swing`), wzmacniając całą taśmę tylną bez żadnego ryzyka dla Achillesa.",
    "entryCriteria": "Zgoda lekarza/fizjo na pełne, stabilne stanie obunóż (FWB w bucie orto z wyrównaniem lub w obuwiu z podpiętką), bezbolesne `ex-c2-weight-shifts` i `ex-c2-box-squat-chair`.",
    "redFlags": "Przerwij przy ciągnięciu w łydce/ścięgnie Achillesa (zwykle oznacza zbyt proste kolana lub przeniesienie ciężaru na palce), bólu ścięgna > 2/10 albo kłuciu w odcinku lędźwiowym."
  },
  "ex-c2-standing-band-press": {
    "diagram": "pallof_press",
    "sides": 2,
    "secPerRep": 4,
    "ytUrl": "https://www.youtube.com/watch?v=Ap1uGI5oEms",
    "ytTitle": "Single arm band chest press",
    "ytChannel": "Grit Fitness & Performance",
    "ytQuery": "standing single arm resistance band chest press anti rotation core",
    "setup": "Zaczep długą gumę KUDDA (żółta 2–10 kg na start) stabilnie za plecami na wysokości klatki piersiowej. Stań tyłem do zaczepu: UWAGA — zamiast głębokiego wykroku ustaw stopy RÓWNOLEGLE nieco szerzej niż biodra, ciężar równo 50/50, kolana minimalnie miękkie, golenie pionowe (0° w lewej kostce!). Chwyć gumę jedną ręką przy boku klatki, łokieć pod kątem ~45° od tułowia.",
    "execution": "Zepnij brzuch (żebra w dół) i pośladki jak w desce. Na wydechu wyciśnij rękę prosto przed mostek, aktywnie hamując chęć skręcenia tułowia w stronę zaczepu. Zatrzymaj 1 sekundę w wyproście, a następnie przez 2–3 sekundy kontrolowanie cofnij łokieć do linii tułowia (nie cofaj barku głęboko za plecy!). Zrób 10 powt. prawą, potem 10 lewą ręką.",
    "mistakes": "Nie wyginaj odcinka lędźwiowego (191 cm!), nie pozwalaj gumie skręcić klatki piersiowej i nie cofaj łokcia daleko za linię pleców (przeciąża przód barku). Nie przyjmuj długiego wykroku, który rozciągałby lewe ścięgno Achillesa w tylnej nodze!",
    "variants": {
      "easier": "Użyj najlżejszej gumy KUDDA żółtej (2–10 kg) z mniejszym wstępnym naciągiem (stań bliżej zaczepu) i poszerz nieco bazę stóp dla większej stabilności.",
      "harder": "Przejdź na gumę KUDDA czerwoną (5–15 kg ~10 kg) lub zrób 2-sekundową pauzę w pełnym wyproście ręki (wzmacnia antyrotację core) — wciąż w bezpiecznej, równoległej pozycji stóp (0° w kostce)."
    },
    "recommendedResistance": "KUDDA żółta (2–10 kg ~4 kg) na start, progresja do KUDDA czerwona (5–15 kg ~10 kg)",
    "whyForProfile": "Łączy trening górnej partii (klatka, barki) z intensywną antyrotacją słabego core w pozycji stojącej i symetrycznym obciążeniem obu nóg. Znakomicie przenosi się na stabilizację tułowia podczas uderzeń w badmintonie bez żadnego ryzyka zgięcia grzbietowego lewej kostki.",
    "entryCriteria": "Zgoda ortopedy i fizjoterapeuty na pełne symetryczne stanie obunóż (FWB w bucie orto z wyrównaniem lub w obuwiu sportowym z podpiętką) oraz opanowane `ex-c2-weight-shifts` i `ex-c2-semi-tandem-balance`.",
    "redFlags": "Przerwij natychmiast przy utracie równowagi, bólu ścięgna Achillesa > 2/10, odruchowym spinaniu lewej łydki/palców, bólu przedniej części barku lub przeproście/bólu lędźwi."
  },
  "ex-c2-gait-heel-toe": {
    "diagram": "calf_raise",
    "sides": 1,
    "secPerRep": 5,
    "ytUrl": "https://www.youtube.com/watch?v=N_V0-vz7N9o",
    "ytTitle": "Improve Your Gait: Tips For Better Walking",
    "ytChannel": "AskDoctorJo",
    "ytQuery": "improve your gait heel to toe walking physical therapy",
    "setup": "Stań przy stabilnym blacie lub ścianie z możliwością podparcia dłońmi. Załóż zalecone przez fizjo obuwie (but orto + wyrównanie prawej nogi LUB stabilne buty biegowe z podkładkami pod piętę). Ustaw stopy na szerokość bioder, wysuń lewą stopę minimalnie (15–20 cm) do przodu, palce skierowane idealnie na wprost.",
    "execution": "Z wyprostowaną sylwetką i napiętym brzuchem delikatnie przenieś ciężar do przodu: najpierw pewny kontakt lewej pięty, potem płynne położenie całej stopy (śródstopie i przodostopie) aż goleń ustawi się pionowo (0° — STOP, nie pchaj kolana dalej do przodu!). Przytrzymaj stabilnie 2 sekundy i cofnij ciężar na prawą nogę.",
    "mistakes": "Nie chodź „płaskim klapnięciem” ani nie wykręcaj lewej stopy palcami mocno na zewnątrz (częsta kompensacja po Achillesie!). Z drugiej strony NIE rób długiego kroku wymuszającego głębokie zgięcie grzbietowe kostki z tyłu.",
    "variants": {
      "easier": "Wykonuj ćwiczenie z bardzo małym zakresem (stopy rozstawione na długość zaledwie 10–15 cm) i mocnym podparciem obu dłoni o blat lub kule, skupiając się na cichym postawieniu pięty i płynnym kontakcie śródstopia.",
      "harder": "Po zgodzie fizjo: wykonaj 6–8 bardzo powolnych, symetrycznych kroków wzdłuż blatu/ściany (krótki krok, równy czas podparcia lewa/prawa, bez wykręcania lewej stopy na zewnątrz jak kaczka)."
    },
    "recommendedResistance": "Masa ciała z asekuracją blatu/krzesła (w bucie orto z kołyską lub obuwiu z podpiętką)",
    "whyForProfile": "Po tygodniach chodzenia o kulach lub w bucie z jedną wyższą podeszwą powstaje nawyk utykania i skręcania bioder. Przy wzroście 191 cm asymetryczny chód szybko generuje bóle lędźwi i przeciążenie zdrowego prawego Achillesa — świadoma reedukacja chodu chroni obie nogi.",
    "entryCriteria": "Zgoda ortopedy i fizjoterapeuty na pełne lub postępujące obciążanie chodu (w bucie orto z obniżonymi klinami lub podczas przejścia do obuwia sportowego z podpiętką 10–15 mm), bezbolesne `ex-c2-weight-shifts` na poziomie min. 50/50.",
    "redFlags": "Przerwij natychmiast przy kłuciu w ścięgnie podczas przetaczania, bólu > 3/10, wymuszonym uczuciu ciągnięcia z tyłu łydki przy końcu kroku, utracie równowagi lub narastającym obrzęku wieczorem."
  }
};

export function getExerciseGuide(ex) {
  const g = EXERCISE_GUIDES[ex.id];
  if (g) return g;
  return {
    diagram: 'generic',
    sides: 1,
    secPerRep: 3.5,
    ytQuery: `${ex.name} exercise proper form`,
    setup: 'Przyjmij stabilną pozycję opisaną w uwagach bezpieczeństwa — bez obciążania gołej lewej stopy i bez bólu ścięgna.',
    execution: ex.instructions || 'Wykonuj ruch powoli i z pełną kontrolą oddechu.',
    mistakes: 'Unikaj pośpiechu, wstrzymywania oddechu oraz jakiegokolwiek bólu w okolicy ścięgna Achillesa.'
  };
}
