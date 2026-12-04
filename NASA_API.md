# API kosmiczne — dokumentacja projektu Space Explorer

Wszystko o zewnętrznych API używanych w projekcie: NASA, NOAA, Where the ISS at / Open Notify i The Space Devs. Klucze, limity, endpointy, format danych, znane problemy, nasz backend i konfiguracja.

Stan na: 2026-12-04.

---

## 1. Klucz API

| Rzecz            | Wartość                                                                 |
|------------------|-------------------------------------------------------------------------|
| Rejestracja      | https://api.nasa.gov (formularz „Generate API Key”)                     |
| Gdzie trzymamy   | `backend/secrets.properties` → `nasa.api-key=...` (plik w `.gitignore`) |
| Alternatywa      | zmienna środowiskowa `NASA_API_KEY`                                     |
| Bez klucza       | backend używa `DEMO_KEY` (bardzo niskie limity)                          |
| Parametr w URL   | `api_key=...` — dokleja go automatycznie `NasaClient`                   |

Zasady:

- Klucz **nigdy nie trafia do przeglądarki**. Frontend woła tylko nasz backend (`/api/...`), a backend dopiero NASA.
- Klucza nie commitujemy i nie wklejamy w kod. Jeśli wyciekł, wygeneruj nowy na api.nasa.gov.
- Kolejność źródeł (od najważniejszego): `secrets.properties` → `NASA_API_KEY` → `DEMO_KEY`.

## 2. Limity zapytań

Sprawdzone w nagłówkach odpowiedzi `api.nasa.gov`:

| Nagłówek                 | Przykład | Znaczenie                          |
|--------------------------|----------|------------------------------------|
| `X-Ratelimit-Limit`      | `2000`   | limit zapytań na godzinę dla klucza |
| `X-Ratelimit-Remaining`  | `1956`   | ile zostało w bieżącej godzinie    |

- Po przekroczeniu NASA zwraca `429`, a nasz backend przekazuje dalej `429` („Przekroczono limit zapytań do NASA”).
- `DEMO_KEY` ma limity rzędu kilkudziesięciu zapytań na godzinę, więc nadaje się tylko do testów.
- `images-api.nasa.gov` (galeria) i `epic.gsfc.nasa.gov` (pliki zdjęć EPIC) **nie wymagają klucza** i nie zużywają limitu.

## 3. Adresy bazowe

| Usługa              | URL                                          | Klucz |
|---------------------|----------------------------------------------|-------|
| Główne API NASA     | `https://api.nasa.gov`                       | tak   |
| Archiwum zdjęć EPIC | `https://epic.gsfc.nasa.gov/archive/natural` | nie   |
| NASA Image Library  | `https://images-api.nasa.gov`                | nie   |

---

## 4. Używane endpointy NASA

### 4.1 APOD — Astronomy Picture of the Day

`GET https://api.nasa.gov/planetary/apod`

| Parametr   | Opis                                        |
|------------|---------------------------------------------|
| `date`     | `YYYY-MM-DD`, od `1995-06-16` do dziś        |
| `api_key`  | klucz                                       |

Inne parametry, których nie używamy: `start_date`/`end_date` (zakres), `count` (losowe N zdjęć), `thumbs=true` (miniatura dla wideo).

Odpowiedź:

| Pole          | Typ    | Opis                                  |
|---------------|--------|---------------------------------------|
| `date`        | string | data zdjęcia                          |
| `title`       | string | tytuł                                 |
| `explanation` | string | opis astronoma                        |
| `url`         | string | zdjęcie w standardowej rozdzielczości lub link do wideo |
| `hdurl`       | string | zdjęcie HD (tylko dla `image`)        |
| `media_type`  | string | `image`, `video` lub `other`          |
| `copyright`   | string | autor, może zawierać `\n`, często brak |

Uwagi:
- **W chwili pisania serwis jest niedostępny**: NASA zwraca `503` „upstream connect error … connection timeout”, także przy wywołaniu bezpośrednim. Problem leży po stronie NASA, nie w naszym kodzie.
- „Dzisiejsze” zdjęcie jest liczone według czasu USA, więc rano w Polsce może go jeszcze nie być. Dlatego bez wybranej daty nie wysyłamy `date`.

### 4.2 NeoWs — Near Earth Object Web Service

#### Feed (lista asteroid w zakresie dat)

`GET https://api.nasa.gov/neo/rest/v1/feed`

| Parametr     | Opis                                        |
|--------------|---------------------------------------------|
| `start_date` | `YYYY-MM-DD`                                |
| `end_date`   | `YYYY-MM-DD`, **maks. 7 dni** od `start_date` |

Struktura odpowiedzi:

```
{
  "element_count": 11,
  "near_earth_objects": {
    "2026-12-04": [ { ...asteroida... }, ... ]
  }
}
```

#### Szczegóły asteroidy

`GET https://api.nasa.gov/neo/rest/v1/neo/{id}`

`id` to numer z pola `id` w feedzie (np. `3906633`). Nieznane `id` daje `404`.

#### Pola asteroidy (wspólne dla feed i szczegółów)

| Pole                                  | Opis                                     |
|---------------------------------------|------------------------------------------|
| `id`, `name`                          | identyfikator i nazwa, np. `(2019 XF2)`  |
| `designation`                         | oznaczenie (tylko szczegóły)             |
| `nasa_jpl_url`                        | karta obiektu w bazie JPL                |
| `absolute_magnitude_h`                | jasność absolutna H (im mniejsza, tym większy obiekt) |
| `estimated_diameter.meters.estimated_diameter_min/max` | szacowana średnica w metrach (są też km, mile, stopy) |
| `is_potentially_hazardous_asteroid`   | czy potencjalnie groźna (PHA)             |
| `is_sentry_object`                    | czy monitorowana przez system Sentry      |
| `close_approach_data[]`               | przeloty (feed: tylko ten z danego dnia; szczegóły: wszystkie historyczne i przyszłe) |
| `orbital_data`                        | parametry orbity (tylko szczegóły)       |

`close_approach_data[]`:

| Pole                                  | Opis                                     |
|---------------------------------------|------------------------------------------|
| `close_approach_date`                 | data przelotu                            |
| `close_approach_date_full`            | data z godziną, np. `2019-Dec-04 08:19`  |
| `orbiting_body`                       | `Earth`, `Moon`, `Mars`, …               |
| `relative_velocity.kilometers_per_hour` / `kilometers_per_second` | prędkość względna |
| `miss_distance.kilometers` / `lunar` / `astronomical` | odległość minięcia (km, LD, AU) |

`orbital_data` (wybrane):

| Pole                          | Opis                                  |
|-------------------------------|---------------------------------------|
| `orbit_class.orbit_class_type` / `orbit_class_description` | klasa orbity, np. `APO` (Apollo) |
| `orbital_period`              | okres w dniach                        |
| `eccentricity`                | mimośród                              |
| `inclination`                 | nachylenie w stopniach                |
| `semi_major_axis`             | półoś wielka (AU)                     |
| `perihelion_distance` / `aphelion_distance` | peryhelium / aphelium (AU) |
| `minimum_orbit_intersection`  | MOID, minimalna odległość orbit (AU)   |
| `first_observation_date` / `last_observation_date` | zakres obserwacji |
| `observations_used`           | liczba obserwacji                     |
| `data_arc_in_days`, `orbit_uncertainty`, `jupiter_tisserand_invariant`, `mean_anomaly`, … | pozostałe, nieużywane |

Uwagi:
- **Liczby przychodzą jako stringi** (`"36732.35"`, `".248"`). Jackson zamienia je na `double` automatycznie.
- `1 LD` (lunar distance) ≈ 384 400 km.

### 4.3 DONKI — Space Weather Database Of Notifications, Knowledge, Information

Wspólne parametry: `startDate`, `endDate` (`YYYY-MM-DD`). **Maks. 60 dni**, przy przekroczeniu NASA zwraca `400` „Date range cannot exceed 60 days”.

#### CME — koronalne wyrzuty masy

`GET https://api.nasa.gov/DONKI/CME`

| Pole                         | Opis                                     |
|------------------------------|------------------------------------------|
| `activityID`                 | np. `2026-11-20T06:24:00-CME-001`        |
| `startTime`                  | `2026-11-20T06:24Z` (UTC, bez sekund)    |
| `sourceLocation`             | np. `N35E60`, często pusty string         |
| `note`                       | opis naukowca                            |
| `instruments[].displayName`  | np. `SOHO: LASCO/C2`                     |
| `link`                       | strona zdarzenia w DONKI                 |
| `cmeAnalyses[]`              | analizy; bierzemy tę z `isMostAccurate: true` |
| `cmeAnalyses[].speed`        | prędkość km/s                            |
| `cmeAnalyses[].halfAngle`    | połowa kąta rozwarcia (°)                |
| `cmeAnalyses[].latitude/longitude` | kierunek (°), `longitude` bywa `null` |
| `cmeAnalyses[].type`         | `S`, `C`, `O`, `R`, `ER` (klasy prędkości wg SWPC) |

`cmeAnalyses` może być `null` lub puste, a wtedy pola prędkości są `null`.

#### GST — burze geomagnetyczne

`GET https://api.nasa.gov/DONKI/GST`

| Pole                       | Opis                                       |
|----------------------------|--------------------------------------------|
| `gstID`                    | identyfikator                              |
| `startTime`                | początek burzy (UTC)                       |
| `allKpIndex[].kpIndex`     | indeks Kp (0–9)                            |
| `allKpIndex[].observedTime`| czas pomiaru                               |
| `linkedEvents[]`           | powiązane zdarzenia (CME, IPS, …)          |
| `link`                     | strona w DONKI                             |

Skala NOAA wyliczana przez nas z maksymalnego Kp: `Kp 5 → G1`, `6 → G2`, `7 → G3`, `8 → G4`, `9 → G5`. Przy Kp ≥ 7 możliwe są zorze nad Polską.

#### Inne typy DONKI (sprawdzone, nieużywane w UI)

| Endpoint                | Status | Uwagi                                   |
|-------------------------|--------|-----------------------------------------|
| `/DONKI/IPS`            | 200    | wstrząsy międzyplanetarne               |
| `/DONKI/SEP`            | 200    | cząstki energetyczne (często `[]`)      |
| `/DONKI/notifications`  | 200    | pełne komunikaty tekstowe, bardzo duże (~350 KB / 2 mies.) |
| `/DONKI/FLR`            | **404**| rozbłyski słoneczne — **endpoint niedziałający** |

### 4.4 EPIC — Earth Polychromatic Imaging Camera (satelita DSCOVR)

| Wariant                 | URL                                                         |
|-------------------------|-------------------------------------------------------------|
| najnowszy dzień         | `GET https://api.nasa.gov/EPIC/api/natural`                 |
| konkretna data          | `GET https://api.nasa.gov/EPIC/api/natural/date/YYYY-MM-DD` |

Odpowiedź: tablica zdjęć z jednego dnia (zwykle ~12, co ~2 h).

| Pole                         | Opis                                   |
|------------------------------|----------------------------------------|
| `identifier`                 | np. `20261202001752`                   |
| `image`                      | nazwa pliku, np. `epic_1b_20261202001752` |
| `caption`                    | podpis                                 |
| `date`                       | `2026-12-02 00:13:03` (UTC, spacja zamiast `T`) |
| `centroid_coordinates.lat/lon` | punkt Ziemi w środku kadru           |

Plik zdjęcia budujemy sami (bez klucza, z serwera EPIC):

```
https://epic.gsfc.nasa.gov/archive/natural/{YYYY}/{MM}/{DD}/jpg/{image}.jpg
https://epic.gsfc.nasa.gov/archive/natural/{YYYY}/{MM}/{DD}/png/{image}.png
```

Używamy `jpg`, bo jest dużo lżejszy. Wariant przez `api.nasa.gov/EPIC/archive/...` wymaga klucza w URL obrazka, a wtedy klucz trafiłby do przeglądarki, więc go nie używamy.

Inne kolekcje: `enhanced`, `aerosol`, `cloud` (zamiast `natural`).

### 4.5 NASA Image and Video Library

`GET https://images-api.nasa.gov/search` — **bez klucza**.

| Parametr     | Opis                                   |
|--------------|----------------------------------------|
| `q`          | fraza (najlepiej po angielsku)          |
| `media_type` | `image`, `video`, `audio`              |
| `page`       | numer strony od 1 (max 100)            |
| `page_size`  | rozmiar strony (my: 24)                |

Inne filtry: `center`, `year_start`, `year_end`, `keywords`, `nasa_id`, `photographer`.

Struktura:

```
collection.metadata.total_hits
collection.items[].data[0]   -> nasa_id, title, description, center, date_created,
                                 keywords[], photographer, secondary_creator, media_type
collection.items[].links[]   -> href + rel: preview (~thumb), alternate (~small, ~medium), canonical (~orig)
collection.links[]           -> rel: next / prev (paginacja)
```

Rozmiary plików: zamieniamy sufiks w URL `~thumb.jpg` na `~small.jpg`, `~medium.jpg`, `~large.jpg` albo `~orig.jpg`.

### 4.6 Sprawdzone i niedziałające

| API                                   | Status | Uwagi                                      |
|---------------------------------------|--------|--------------------------------------------|
| Mars Rover Photos (`/mars-photos/...`)| 404    | aplikacja Heroku nie istnieje („No such app”) |
| DONKI FLR                             | 404    | patrz wyżej                                |
| APOD                                  | 503    | chwilowa awaria po stronie NASA            |

---

## 5. Nasz backend (Spring Boot, port 8080)

Frontend woła wyłącznie te endpointy. W dev Angular przekierowuje `/api` na `http://localhost:8080` (`frontend/proxy.conf.json`).

| Endpoint                                         | Parametry (opcjonalne)              | Źródło NASA            | Walidacja |
|--------------------------------------------------|-------------------------------------|------------------------|-----------|
| `GET /api/nasa/apod`                                  | `date`                              | APOD                   | data 1995-06-16 … dziś |
| `GET /api/nasa/asteroids`                             | `startDate`, `endDate` (domyślnie dziś) | NeoWs feed          | maks. 7 dni |
| `GET /api/nasa/asteroids/{id}`                        | —                                   | NeoWs neo              | `id` tylko cyfry |
| `GET /api/nasa/space-weather`                         | `startDate`, `endDate` (domyślnie 30 dni) | DONKI CME + GST  | maks. 60 dni |
| `GET /api/nasa/epic`                                  | `date` (puste = najnowsze)          | EPIC natural           | —         |
| `GET /api/nasa/gallery`                               | `query` (domyślnie `nebula`), `page` | Image Library        | fraza niepusta, strona 1–100 |

### Co backend dodaje ponad surowe dane NASA

- **Asteroidy (feed):** spłaszczona lista posortowana po dacie i odległości oraz pola `closest`, `fastest`, `largest` i `hazardousCount`.
- **Asteroida (szczegóły):** `recentApproaches` (5 ostatnich) i `upcomingApproaches` (10 najbliższych) zamiast setek przelotów.
- **Pogoda kosmiczna:** jedna „najdokładniejsza” analiza na CME, `maxKpIndex` i skala `G0–G5` na burzę, `fastestCmeKmPerSecond` i `strongestKpIndex`.
- **EPIC:** gotowe `imageUrl` i `takenAt` w formacie ISO.
- **Galeria:** `previewUrl` (thumb) i `fullUrl` (medium), `author` = `photographer` albo `secondary_creator`.
- Wszystkie nazwy pól w camelCase (`media_type` → `mediaType` itd.).

### Błędy (format `ProblemDetail`, RFC 9457)

```json
{ "status": 502, "title": "Bad Gateway", "detail": "NASA API responded with status 503" }
```

| Sytuacja                                  | Nasz status | Komunikat we frontendzie                      |
|-------------------------------------------|-------------|-----------------------------------------------|
| Złe parametry, zły zakres dat             | 400         | treść `detail` z backendu                     |
| NASA `404` (np. nieznana asteroida)       | 404         | „Nie znaleziono takiego obiektu w bazie NASA.” |
| NASA `429`                                | 429         | „Przekroczono limit zapytań do NASA…”         |
| NASA inny błąd (np. 503)                  | 502         | „Serwis NASA chwilowo nie działa…”            |
| Timeout / brak połączenia                 | 503         | „Brak połączenia z NASA…”                     |

### Konfiguracja (`backend/src/main/resources/application.yml`)

```yaml
nasa:
  api-url: https://api.nasa.gov
  api-key: ${NASA_API_KEY:DEMO_KEY}
  epic-archive-url: https://epic.gsfc.nasa.gov/archive/natural
  image-library-url: https://images-api.nasa.gov
  timeout: 10s
```

`timeout` (obecnie `app.http.timeout`) dotyczy połączenia i odczytu. NASA bywa bardzo wolna, a bez timeoutu UI wisiało na „Ładowanie…”.

### Gdzie co jest w kodzie

| Rzecz                         | Plik                                                          |
|-------------------------------|---------------------------------------------------------------|
| Klient api.nasa.gov + klucz   | `backend/.../feature/nasa/NasaClient.java` |
| Konfiguracja                  | `backend/.../feature/nasa/NasaProperties.java`                 |
| Timeout HTTP                  | `backend/.../shared/http/UpstreamClientFactory.java`               |
| Zakres dat + walidacja        | `backend/.../shared/time/DateRange.java`                      |
| Obsługa błędów                | `backend/.../shared/error/GlobalExceptionHandler.java`        |
| Funkcje                       | `backend/.../feature/nasa/{apod,asteroids,spaceweather,epic,gallery,exoplanets}` |
| Klient galerii (bez klucza)   | `backend/.../feature/nasa/gallery/ImageLibraryClient.java`         |
| Frontend — wywołania API      | `frontend/src/app/features/<źródło>/*/*.api.ts` (`httpResource`)       |
| Frontend — modele danych      | `frontend/src/app/features/<źródło>/*/*.model.ts`                      |
| Frontend — teksty błędów      | `frontend/src/app/shared/util/error-message.ts`               |

---

## 5a. Egzoplanety — NASA Exoplanet Archive

`GET https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=<ADQL>&format=json` — **bez klucza**.

Zapytanie wysyłane przez backend (jedno, cała tabela, cache 24 h):

```sql
select pl_name,hostname,disc_year,discoverymethod,disc_facility,
       pl_orbper,pl_rade,pl_bmasse,pl_eqt,sy_dist,sy_snum,sy_pnum
from pscomppars
```

| Kolumna           | Opis                                   |
|-------------------|----------------------------------------|
| `pl_name`         | nazwa planety                          |
| `hostname`        | gwiazda macierzysta                    |
| `disc_year`       | rok odkrycia                           |
| `discoverymethod` | metoda (Transit, Radial Velocity, …)   |
| `disc_facility`   | obserwatorium / teleskop               |
| `pl_orbper`       | okres orbitalny (dni)                  |
| `pl_rade`         | promień (w promieniach Ziemi)           |
| `pl_bmasse`       | masa (w masach Ziemi)                   |
| `pl_eqt`          | temperatura równowagowa (K)            |
| `sy_dist`         | odległość (parseki, ×3,26156 = lata świetlne) |
| `sy_snum` / `sy_pnum` | liczba gwiazd / planet w układzie  |

- `pscomppars` to jeden wiersz na planetę (parametry złożone). `ps` ma wiele wierszy na planetę (każda publikacja osobno).
- Około 6,5 tys. wierszy, ~1 MB JSON. Filtrowanie, sortowanie i stronicowanie robi backend w pamięci.
- „Potencjalnie nadające się do życia” to **nasza heurystyka**: promień 0,5–1,6 ⊕ i temperatura 180–310 K.

## 5b. NOAA SWPC — zorze, Kp, wiatr słoneczny

Baza: `https://services.swpc.noaa.gov` — **bez klucza**, bez limitów. Cache w backendzie: 5 min.

| Endpoint                                         | Co zawiera                                         |
|--------------------------------------------------|----------------------------------------------------|
| `/products/noaa-planetary-k-index-forecast.json` | Kp co 3 h: `time_tag`, `kp`, `observed` (`observed` / `estimated` / `predicted`), `noaa_scale` |
| `/products/noaa-planetary-k-index.json`          | tylko zmierzone Kp z 7 dni (nie używamy)           |
| `/json/ovation_aurora_latest.json`               | model OVATION: siatka 1°×1°, `coordinates: [[lon, lat, prawdopodobieństwo %], …]`, ~900 KB |
| `/products/summary/solar-wind-speed.json`        | `[{ proton_speed, time_tag }]` — km/s              |
| `/products/summary/solar-wind-mag-field.json`    | `[{ bt, bz_gsm, time_tag }]` — nT                  |
| `/products/noaa-scales.json`                     | skale R/S/G; klucz `"0"` = teraz, `"1"–"3"` = prognoza na kolejne dni |

Uwagi:
- `time_tag` w Kp nie ma strefy czasowej, ale jest w **UTC**.
- OVATION: długość geograficzna 0–359 (wschodnia), szerokość −90…90. Polska to ok. lat 49–55 i lon 14–24.
- Nasza ocena szansy dla Polski: maks. prawdopodobieństwo z obszaru Polski ≥ 50% → wysoka, ≥ 10% → możliwa, inaczej niska.
- Interpretacja Kp: 5 = burza G1, 6 = G2 (zorza możliwa na północy Polski), ≥ 7 = G3+ (zorza możliwa w całej Polsce).
- `products/solar-wind/plasma-2-hour.json` już nie istnieje (404). Zamiast niego używamy `products/summary/...`.

## 5c. ISS — Where the ISS at + Open Notify

| Źródło          | Endpoint                                                        | Uwagi |
|-----------------|-----------------------------------------------------------------|-------|
| Where the ISS at | `GET https://api.wheretheiss.at/v1/satellites/25544?units=kilometers` | pozycja, wysokość, prędkość, `visibility` (`daylight`/`eclipsed`), `footprint` |
| Where the ISS at | `GET .../25544/positions?timestamps=t1,t2,…&units=kilometers`  | **maks. 10 znaczników czasu** na zapytanie; z nich budujemy trasę ±50 min |
| Open Notify (zapas) | `GET http://api.open-notify.org/iss-now.json`               | tylko szerokość/długość (jako **stringi**) i czas; **tylko HTTP** |

- Oba serwisy **bywają bardzo wolne lub nie odpowiadają**. Backend ma dla nich timeout 5 s. Gdy Where the ISS at zawiedzie, bierze pozycję z Open Notify (wtedy brak wysokości, prędkości i oświetlenia).
- Frontend odpytuje pozycję co 5 s, trasę co 5 min. Przy błędzie zostawia ostatnią znaną pozycję.
- `api.open-notify.org/astros.json` (ludzie w kosmosie) jest **nieaktualny**: pokazuje załogę z 2024 albo pustą odpowiedź. Zamiast niego używamy Launch Library 2.
- Mapa: Leaflet + kafelki OpenStreetMap (`tile.openstreetmap.org`, wymagana atrybucja), przyciemnione filtrem CSS. Kafelki CARTO wymagają teraz klucza.

## 5d. The Space Devs — Launch Library 2

Baza: `https://ll.thespacedevs.com/2.3.0` — **bez klucza**, ale **limit ok. 15 zapytań na godzinę na IP**. Dlatego backend trzyma cache: starty 15 min, astronauci 1 h.

| Endpoint                                             | Co zawiera |
|------------------------------------------------------|------------|
| `/launches/upcoming/?limit=20&mode=normal`           | najbliższe starty (także te sprzed kilku godzin ze statusem „Success”) |
| `/astronauts/?in_space=true&limit=50&mode=normal`    | wszyscy obecnie w kosmosie |

Pola startu (wybrane): `name`, `status.name/abbrev` (`Go`, `TBC`, `TBD`, `Success`, `Failure`…), `net` (planowany czas T-0), `window_start/end`, `probability` (szansa pogody %), `weather_concerns`, `launch_service_provider.name`, `rocket.configuration.full_name`, `mission.name/description/type/orbit.name`, `pad.name`, `pad.location.name`, `pad.country.alpha_2_code`, `pad.map_url`, `image.image_url`, `webcast_live`.

Pola astronauty (wybrane): `name`, `type.name`, `agency.name/abbrev`, `nationality[].alpha_2_code`, `image.thumbnail_url`, `time_in_space` i `eva_time` (ISO-8601 duration, np. `P234DT12H57M48S`), `age`, `bio`, `wiki`, `first_flight`, `last_flight`.

- `mode=list` / `normal` / `detailed` zmienia ilość danych. `detailed` zawiera m.in. linki do transmisji (`vid_urls`).
- `in_space=true` zwraca też **nie-ludzi**: psa Łajkę i manekina Starman w Tesli. Backend odfiltrowuje `type.name == "Non-Human"`.

## 5e. Wszystkie endpointy naszego backendu

| Źródło          | Endpoint                         | Parametry                                                   | Cache |
|-----------------|----------------------------------|-------------------------------------------------------------|-------|
| NASA            | `GET /api/nasa/apod`             | `date`                                                      | —     |
| NASA            | `GET /api/nasa/asteroids`        | `startDate`, `endDate` (≤ 7 dni)                            | —     |
| NASA            | `GET /api/nasa/asteroids/{id}`   | —                                                           | —     |
| NASA            | `GET /api/nasa/space-weather`    | `startDate`, `endDate` (≤ 60 dni)                           | —     |
| NASA            | `GET /api/nasa/epic`             | `date`                                                      | —     |
| NASA            | `GET /api/nasa/gallery`          | `query`, `page`                                             | —     |
| NASA            | `GET /api/nasa/exoplanets`       | `search`, `method`, `habitableOnly`, `sort` (`NEWEST`, `NEAREST`, `LARGEST`, `SMALLEST`, `HEAVIEST`), `page` | 24 h |
| NOAA            | `GET /api/noaa/aurora`           | —                                                           | 5 min |
| ISS             | `GET /api/iss/position`          | —                                                           | —     |
| ISS             | `GET /api/iss/track`             | —                                                           | —     |
| The Space Devs  | `GET /api/space-devs/launches`   | —                                                           | 15 min |
| The Space Devs  | `GET /api/space-devs/astronauts` | —                                                           | 1 h   |

Pełna konfiguracja (`application.yml`):

```yaml
app:
  http:
    timeout: 10s
nasa:
  api-url: https://api.nasa.gov
  api-key: ${NASA_API_KEY:DEMO_KEY}
  epic-archive-url: https://epic.gsfc.nasa.gov/archive/natural
  image-library-url: https://images-api.nasa.gov
  exoplanet-archive-url: https://exoplanetarchive.ipac.caltech.edu
  exoplanet-cache-ttl: 24h
noaa:
  api-url: https://services.swpc.noaa.gov
  aurora-cache-ttl: 5m
iss:
  api-url: https://api.wheretheiss.at
  fallback-api-url: http://api.open-notify.org
  timeout: 5s
space-devs:
  api-url: https://ll.thespacedevs.com/2.3.0
  launches-cache-ttl: 15m
  astronauts-cache-ttl: 1h
```

Struktura kodu: `backend/.../feature/{nasa,noaa,iss,spacedevs}/<funkcja>` i `frontend/src/app/features/{nasa,noaa,iss,space-devs}/<funkcja>`. Każdy klient zewnętrzny powstaje przez `shared/http/UpstreamClientFactory` (timeout + zamiana błędów na `UpstreamApiException`). Cache to `shared/cache/TimedCache`. Lista źródeł w UI jest w `frontend/src/app/core/providers/data-providers.ts`.

## 6. Szybkie testy z terminala

```bash
curl "http://localhost:8080/api/nasa/asteroids"
curl "http://localhost:8080/api/nasa/asteroids/3906633"
curl "http://localhost:8080/api/nasa/space-weather?startDate=2026-11-01&endDate=2026-12-04"
curl "http://localhost:8080/api/nasa/epic?date=2026-12-02"
curl "http://localhost:8080/api/nasa/gallery?query=saturn&page=2"
curl "http://localhost:8080/api/nasa/apod?date=2026-11-20"
curl "http://localhost:8080/api/nasa/exoplanets?habitableOnly=true&sort=NEAREST"
curl "http://localhost:8080/api/noaa/aurora"
curl "http://localhost:8080/api/iss/position"
curl "http://localhost:8080/api/space-devs/launches"
curl "http://localhost:8080/api/space-devs/astronauts"
```

Bezpośrednio do NASA (podstaw własny klucz):

```bash
curl -i "https://api.nasa.gov/neo/rest/v1/feed?start_date=2026-12-04&end_date=2026-12-04&api_key=TWOJ_KLUCZ"
```

`-i` pokazuje nagłówki `X-Ratelimit-*`.

## 7. Linki

- Katalog API: https://api.nasa.gov
- DONKI: https://ccmc.gsfc.nasa.gov/tools/DONKI/
- EPIC: https://epic.gsfc.nasa.gov
- Image Library: https://images.nasa.gov
- JPL Small-Body Database: https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html
- NASA Exoplanet Archive (TAP): https://exoplanetarchive.ipac.caltech.edu/docs/TAP/usingTAP.html
- NOAA SWPC: https://services.swpc.noaa.gov/
- Where the ISS at: https://wheretheiss.at/w/developer
- Open Notify: http://open-notify.org/Open-Notify-API/
- Launch Library 2: https://ll.thespacedevs.com/docs/
