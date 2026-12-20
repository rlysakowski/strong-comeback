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
