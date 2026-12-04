# Pomysły na aplikacje z danymi kosmicznymi

Każdy pomysł korzysta z danych, które ten projekt już pobiera (szczegóły w [NASA_API.md](NASA_API.md)). Przy każdym podane są źródła, kluczowe funkcje i ocena trudności: ★ = weekend, ★★ = tydzień lub dwa, ★★★ = większy projekt.

---

## 1. „Czy dziś zobaczę coś na niebie?” — powiadomienia dla Polski ★★

Jedna aplikacja (PWA lub mobilna), która codziennie wieczorem mówi, co warto zobaczyć nad głową użytkownika.

- **Źródła:** NOAA (zorze, Kp), ISS (przeloty), opcjonalnie prognoza zachmurzenia (np. Open-Meteo, bez klucza).
- **Funkcje:**
  - powiadomienie push, gdy prawdopodobieństwo zorzy dla miasta użytkownika przekroczy próg, np. 10%;
  - przelot ISS nad miastem: godzina, kierunek, jasność (stacja widoczna tylko gdy jest w słońcu, a obserwator w ciemności);
  - „wskaźnik nieba”: zachmurzenie + Kp + przeloty w jednej ocenie 0–10.
- **Dlaczego warto:** realna potrzeba (zorze nad Polską w 2024–2026 były głośnym tematem), łatwo zrobić wartość już z obecnego backendu.

## 2. Asteroid Watch — kosmiczne zagrożenia dla laika ★★

Strona, która tłumaczy dane NeoWs na ludzki język.

- **Źródła:** NASA NeoWs (feed + szczegóły), DONKI.
- **Funkcje:**
  - porównanie wielkości asteroidy z obiektem znanym z życia (autobus, Pałac Kultury, stadion);
  - odległość przelotu w jednostkach „odległość Ziemia–Księżyc”;
  - oś czasu nadchodzących zbliżeń na rok do przodu;
  - wizualizacja orbity w 3D (Three.js) z parametrów orbitalnych z endpointu szczegółów;
  - „kalkulator uderzenia”: energia w kilotonach TNT z masy i prędkości (szacunek, wyraźnie oznaczony).
- **Dlaczego warto:** dane są, brakuje skali, którą człowiek rozumie.

## 3. Egzoplanetarny katalog wycieczek ★★

Fikcyjne „biuro podróży międzygwiezdnych” zbudowane na prawdziwych danych.

- **Źródła:** NASA Exoplanet Archive.
- **Funkcje:**
  - karta planety: rok trwa X dni, grawitacja ~Y g (z masy i promienia), temperatura, czas lotu światłem i sondą Voyager;
  - filtry „podobna do Ziemi”, „najbliższe”, „najdziwniejsze” (np. rok krótszy niż doba);
  - generowany „plakat turystyczny” planety (SVG lub AI) z prawdziwymi parametrami;
  - porównanie dwóch planet obok siebie.
- **Dlaczego warto:** edukacja przez zabawę, dobra baza na projekt portfolio.

## 4. Codzienny quiz kosmiczny ★

Jedno pytanie dziennie, w stylu Wordle.

- **Źródła:** APOD, egzoplanety, astronauci, starty rakiet.
- **Funkcje:**
  - „Zgadnij, co jest na zdjęciu dnia” (APOD, odpowiedź z tytułu);
  - „Która planeta jest większa?” lub „Kto był dłużej w kosmosie?”;
  - seria dni, wynik do udostępnienia jako emoji.
- **Dlaczego warto:** prosty, angażujący, dane odświeżają się same.

## 5. Mission Control — kalendarz startów ★★

Kalendarz startów rakiet z przypomnieniami.

- **Źródła:** The Space Devs (starty, astronauci).
- **Funkcje:**
  - eksport startów do Google Calendar / iCal (plik `.ics`);
  - przypomnienie 30 minut przed startem z linkiem do transmisji;
  - statystyki: starty na rok per kraj i operator, skuteczność rakiet;
  - „ulubione”: śledzenie konkretnej rakiety lub misji.
- **Uwaga:** limit API ~15 zapytań/h, więc cache po stronie backendu jest konieczny (już jest).

## 6. Ziemia z kosmosu — timelapse ★★

Animacja Ziemi z kamery EPIC.

- **Źródła:** NASA EPIC.
- **Funkcje:**
  - złożenie zdjęć z jednego dnia w animację obrotu Ziemi (GIF/MP4 generowany na backendzie);
  - porównanie tej samej daty w różnych latach (pory roku, pokrywa lodowa);
  - „Ziemia w dniu Twoich urodzin” (archiwum od 2015).
- **Dlaczego warto:** efektowne wizualnie, mało kto zna to API.

## 7. Dashboard pogody kosmicznej dla krótkofalowców i operatorów GPS/dronów ★★★

Narzędzie dla ludzi, których sprzęt zależy od Słońca.

- **Źródła:** NOAA (Kp, wiatr słoneczny, skale R/S/G), DONKI (rozbłyski, CME, burze).
- **Funkcje:**
  - ostrzeżenia: zaniki łączności radiowej (skala R), błędy GPS przy wysokim Kp;
  - „czy dziś bezpiecznie latać dronem” (Kp ≥ 5 zaburza kompas i GPS);
  - historia burz i alerty e-mail / webhook (Discord, Slack).
- **Dlaczego warto:** wąska nisza, ale z realną potrzebą; możliwy model płatny.

## 8. Kosmiczna tapeta dnia ★

Mała aplikacja desktopowa (np. Tauri lub Electron) albo skrypt.

- **Źródła:** APOD, EPIC, galeria NASA.
- **Funkcje:** codzienna zmiana tapety, opis zdjęcia w powiadomieniu, archiwum ulubionych.
- **Dlaczego warto:** najprostszy pomysł na start; jeden endpoint.

## 9. Asystent AI „Zapytaj o kosmos” ★★★

Czat, który odpowiada na pytania na podstawie aktualnych danych, nie z pamięci modelu.

- **Źródła:** wszystkie endpointy backendu jako narzędzia (tool use) dla modelu Claude.
- **Przykładowe pytania:**
  - „Czy w ten weekend będzie zorza w Gdańsku?”
  - „Kto jest teraz na ISS i jak długo?”
  - „Pokaż 5 najbliższych planet podobnych do Ziemi.”
- **Dlaczego warto:** nasz backend to gotowy zestaw narzędzi; model tylko wybiera, co wywołać, i tłumaczy wynik.

## 10. Edukacyjna aplikacja dla szkół ★★★

Lekcje fizyki i geografii z prawdziwymi danymi.

- **Źródła:** wszystkie.
- **Funkcje:**
  - gotowe scenariusze lekcji: „Jak szybko leci ISS?” (liczymy z dwóch pozycji), „Prawa Keplera na egzoplanetach” (okres vs odległość);
  - zadania z danymi na żywo, eksport do CSV/Excel;
  - tryb nauczyciela: klasa, wyniki uczniów.
- **Dlaczego warto:** dane są darmowe i aktualne, a materiałów po polsku jest mało.

---

## Co zrobiłbym najpierw

1. **Pomysł 1 (niebo nad Polską):** największa wartość przy najmniejszej pracy; backend ma już zorze i ISS, brakuje tylko przelotów nad punktem i powiadomień.
2. **Pomysł 4 (quiz):** szybki, dobry do pokazania znajomym.
3. **Pomysł 9 (asystent AI):** najciekawszy technicznie, korzysta z całego backendu naraz.

## Ograniczenia, o których trzeba pamiętać

- Klucz NASA: 2000 zapytań na godzinę; przy wielu użytkownikach potrzebny cache (jak w obecnym backendzie).
- The Space Devs: ~15 zapytań na godzinę bez płatnego planu.
- Źródła ISS bywają niestabilne; potrzebny fallback (już jest) albo własne liczenie pozycji z danych TLE (np. CelesTrak + biblioteka `satellite.js`), co daje też przeloty nad dowolnym miejscem.
- Część API NASA nie działa (Mars Rover Photos, InSight, rozbłyski w DONKI) — lista w NASA_API.md.
