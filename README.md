# Space Explorer

Spring Boot 4 (Java 21) backend proxying public space APIs (NASA, NOAA, Where the ISS at, The Space Devs), Angular 21 frontend with a data-source switcher.

## Data sources

| Source          | Views                                                              |
|-----------------|--------------------------------------------------------------------|
| NASA            | asteroids, asteroid details, space weather, exoplanets, EPIC, gallery, APOD |
| NOAA SWPC       | aurora forecast for Poland, Kp, solar wind                         |
| ISS             | live position map with ground track                                |
| The Space Devs  | upcoming launches, people in space                                 |

Endpoints, payloads and limits: [NASA_API.md](NASA_API.md).

## API key

The key is read from `backend/secrets.properties` (git-ignored) or from the `NASA_API_KEY` environment variable. Without either, `DEMO_KEY` is used.

```properties
nasa.api-key=YOUR_KEY
```

## Run

```bash
cd backend
./mvnw spring-boot:run
```

```bash
cd frontend
npm start
```

Open http://localhost:4200. The dev server proxies `/api` to `http://localhost:8080`.

Pełna dokumentacja wszystkich API (NASA, NOAA, ISS, The Space Devs) i endpointów backendu: [NASA_API.md](NASA_API.md).
