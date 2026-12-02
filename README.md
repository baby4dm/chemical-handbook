# Chemical Handbook

A mobile reference for hazardous chemical substances. Look a substance up by name, UN number, formula or hazard code, or **point the phone camera at a hazard placard** and the app recognises the number and shows what the substance is, how dangerous it is and what first aid to give.

The project is three services in one repository:

```
┌──────────────────┐   REST    ┌──────────────────┐   HTTP    ┌──────────────────┐
│  mobile/         │ ────────▶ │  backend/        │ ────────▶ │  ocr-service/    │
│  Expo · React    │           │  Spring Boot     │           │  FastAPI ·       │
│  Native · TS     │ ◀──────── │  REST API        │ ◀──────── │  EasyOCR         │
└──────────────────┘   JSON    └────────┬─────────┘   text    └──────────────────┘
                                        │ JPA
                                  ┌─────▼──────┐
                                  │ PostgreSQL │
                                  └────────────┘
```

| Part | Stack | What it does |
|------|-------|--------------|
| [`backend/`](backend) | Java 17, Spring Boot 3, Spring Data JPA, PostgreSQL, springdoc-openapi, JUnit 5 + Mockito | REST API: lookup by name, UN (OON) number, IMDG/HAZ code and formula; filtered, paginated search; image → substance via the OCR service |
| [`mobile/`](mobile) | Expo 52, React Native, TypeScript, Expo Router, expo-camera | Search, filters, substance cards, bookmarks and history, camera scanning |
| [`ocr-service/`](ocr-service) | Python, FastAPI, EasyOCR | Extracts text from a photo of a hazard placard |

## Features

- **Search and filters** by aggregation state, density relative to air and water, solubility, general hazard and reaction with water
- **Lookup by identifier:** name, UN number, IMDG code, HAZ code, chemical formula
- **Camera scanning:** photo → OCR → matching substance card
- **Substance card:** physical properties, NFPA-style danger square, health effects, first aid
- **Bookmarks and history**, stored on the device
- **API docs** in Swagger UI at `/swagger-ui.html`

## Running locally

### Backend, database and OCR (Docker)

```bash
docker compose up --build
```

- API: http://localhost:8080 · Swagger UI: http://localhost:8080/swagger-ui.html
- OCR service: http://localhost:8000/docs

> The substance data isn't part of this repository. On a fresh database Hibernate creates empty tables, so the API starts but returns no results until you load data.

Credentials default to `postgres` / `postgres`; override them with `DB_USERNAME` and `DB_PASSWORD` in a `.env` file next to `docker-compose.yml`.

### Mobile app

```bash
cd mobile
cp .env.example .env    # set EXPO_PUBLIC_API_URL to your computer's LAN IP, e.g. http://192.168.0.10:8080
npm install
npx expo start
```

Open it in Expo Go on a phone on the same Wi-Fi network. A phone can't reach `localhost` on your computer, which is why the API address comes from `.env`.

## API overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/substances` | All substances |
| GET | `/substances/search` | Search with filters and pagination (`page`, `limit`, `search`, `aggregationState`, `densityAir`, …) |
| GET | `/substances/{name}` | By name |
| GET | `/substances/oon-number/{number}` | By UN number |
| GET | `/substances/imdg/{code}` | By IMDG code |
| GET | `/substances/haz/{code}` | By HAZ code |
| GET | `/substances/formula/{formula}` | By chemical formula |
| POST | `/substances/extract-text` | Upload a photo (multipart `file`) → recognised substance |
| GET | `/substances/ids` | All substance IDs |

## Tests

```bash
cd backend
mvn test
```

Controller tests (MockMvc) and service tests (Mockito) cover lookups, search and error handling.

## Repository history

The three parts were developed as separate repositories and merged here with their full commit history preserved.
