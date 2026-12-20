# Nepremičnine

Demo aplikacija za oglase nepremičnin: React/Vite frontend in Express backend.

## Lokalni zagon

Backend (port 3000):

```bash
cd backend
npm ci
npm start
```

Frontend:

```bash
cd frontend
npm ci
npm run dev
```

## API

| Endpoint | Opis |
| --- | --- |
| `GET /api/nepremicnine` | seznam oglasov; filtri `city`, `type`, `minPrice`, `maxPrice`, `minBeds`, razvrščanje `sort` |
| `GET /api/nepremicnine/:id` | en oglas; 404 vrne `{ "error": "not_found", "id": "..." }` |
| `GET /api/version` | različica backenda |

## Testi

```bash
cd backend && npm test
cd frontend && npm test
```

## Izdaje

Različice in CHANGELOG ureja release-please, glej [RELEASING.md](RELEASING.md).
