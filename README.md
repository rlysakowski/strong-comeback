# Strong Comeback — RPG Trening & Rehabilitacja (PWA dla iPhone 15 Pro Max)

Osobista aplikacja treningowo-rehabilitacyjna stworzona specjalnie pod okres powrotu do sprawności po szyciu ścięgna Achillesa (14.11.2026) — działająca **100% za darmo na iPhone 15 Pro Max** bez konta deweloperskiego Apple (jako natywnie wyglądająca aplikacja PWA działająca także offline).

---

## Jak zainstalować na iPhone 15 Pro Max (100% za darmo, w 1 minutę)

### Metoda 1 — Najszybsza (Netlify Drop — zero konta i zero konfiguracji technicznej)
1. Wejdź na Macu na stronę **https://app.netlify.com/drop** (darmowe konto Netlify sprawi, że link będzie działał bezterminowo).
2. Przeciągnij cały folder **`Training app`** w okno przeglądarki.
3. Po 5 sekundach dostaniesz darmowy, bezpieczny link `https://....netlify.app`.
4. Otwórz ten link w **Safari na iPhone 15 Pro Max**.
5. Kliknij ikonę **Udostępnij** (kwadrat ze strzałką w górę na dole ekranu) → wybierz **„Dodaj do ekranu początkowego”** → **Dodaj**.
6. Na pulpicie iPhone'a pojawi się ikona **Strong Comeback** — otwiera się na pełnym ekranie (bez paska Safari), zapisuje wszystkie dane lokalnie i działa również bez internetu!

### Metoda 2 — GitHub Pages (darmowe na zawsze)
1. Załóż darmowe repozytorium na GitHubie i wrzuć zawartość tego folderu.
2. W zakładce *Settings → Pages* wybierz gałąź `main` (folder `/root`).
3. Otwórz wygenerowany adres `https://<twój-login>.github.io/<nazwa>/` w Safari na iPhonie i dodaj do ekranu początkowego.

### Podgląd lokalny na Macu (do szybkiego testu)
```bash
python3 -m http.server 8080
```
Następnie otwórz `http://localhost:8080` w przeglądarce na Macu (lub `http://<IP-twojego-Maca>:8080` w tej samej sieci Wi-Fi na iPhonie).

---

## Najważniejsze funkcje aplikacji

- **Bezpieczna baza 40 ćwiczeń (Faza 1–4)**:
  - **29 ćwiczeń aktywnych na start (Faza 1 — but ortopedyczny, bez obciążania gołej stopy i ZERO rozciągania Achillesa)**: wzmacnianie lewej nogi przeciw zanikowi mięśni (Quad Sets, Straight Leg Raise, Hip Abduction, Clamshells, Wyprost kolana z gumą, Cross-Education Glute Bridge), Core pod 191 cm wzrostu (Martwy Robak, Deska klasyczna w bucie orto, Shoulder Taps, Pallof Press, Side Plank z kolan), Klatka/Plecy/Ramiona (Pompki klasyczne w bucie orto z Twoim aktualnym 15/10/10, KB Floor Press, Z-Press, KB Halo, Wiosłowanie gumą) oraz bezpieczne rozciąganie.
  - **11 ćwiczeń przyszłych (Fazy 2–4)** zapisanych jako **ukryte/nieaktywne** — odblokujesz je jednym kliknięciem dopiero po USG i zgodzie lekarza/fizjoterapeuty.
  - Możliwość dodawania własnych ćwiczeń oraz przełączania **Aktywne / Ukryte** dla każdego ćwiczenia.
- **Plan Tygodniowy + Kalkulator Workloadu**: gotowy plan na cały tydzień z podglądem liczby serii, szacowanego czasu z przerwami, tonażu kettlebella, wyniku obciążenia (0–100) i balansu partii.
- **Konfigurowalne przerwy per ćwiczenie + pytanie o zapis na stałe**:
  - Każde ćwiczenie ma własny domyślny czas przerwy i automatyczny stoper z sygnałem dźwiękowym 3-2-1.
  - Jeśli w trakcie treningu skrócisz lub wydłużysz przerwę (albo zmienisz ciężar/powtórzenia/serie), aplikacja zapyta: **„Tylko na dziś”** czy **„Zmień na stałe do kolejnych treningów”**.
- **System RPG (Rozwój Bohatera)**:
  - Poziomy, rangi (od *Zardzewiałego Wędrowca* do *Legendy Żelaznego Powrotu*), 5 atrybutów (`STR`, `VIT/Core`, `REC/Noga`, `AGI/Mobilność`, `WIL/Dyscyplina`), wykres radarowy, misje tygodniowe, 4 rozdziały kampanii i 10 odznak.
- **Dashboard & Progresja**: seria dni (streak), mapa zaangażowania 28 dni, wykres 7 dni, kontrola bólu ścięgna Achillesa (0–10), automatyczne rekomendacje progresji obciążeń oraz 1-klikowy **Eksport/Import kopii zapasowej JSON**.
