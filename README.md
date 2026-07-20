# redis-viewer (Feature Extraction)

This repository is a source extraction of the Redis Viewer feature from messaging-lite.

Extraction goal:
- Keep the Redis Viewer UI and behavior identical.
- Keep Redis debug API contracts and auth behavior identical.
- Remove runtime dependency on messaging-lite.

## What Was Copied

- Frontend source copied as-is from messaging-lite:
	- `public/redis-viewer.html` -> `frontend/redis-viewer.html`
- Backend source copied as-is for Redis Viewer APIs and required dependencies:
	- `src/api/debug.js`
	- `src/infrastructure/middleware/debug-auth-middleware.js`
	- `src/infrastructure/database/redis.js`
	- and required transitive modules under `backend/src/**`

See:
- `docs/DEPENDENCY_GRAPH.md`
- `docs/MIGRATION_MAP.md`
- `docs/VALIDATION_REPORT.md`

## Run

1. Copy env files:

```bash
cp .env.example .env
cp backend/.env.example backend/.env
```

2. Set `DEBUG_API_KEY` in both `.env` and `backend/.env`.

3. Start:

```bash
docker compose up --build
```

4. Open:
- `http://localhost:8081/v1/mca/public/redis-viewer.html`

Notes:
- Host ports are mapped to `8081` (backend) and `6380` (redis) to avoid local collisions.
- Inside container, service still runs on `8080` and Redis on `6379`.

## API Base and Auth

- API base path: `/v1/mca/api`
- Debug auth header: `x-debug-key`
- Auth/modal/sessionStorage behavior is preserved by copied UI and middleware.

## Scope

Included:
- Redis Viewer UI
- Redis debug endpoints used by Redis Viewer and related debug API behavior in copied `debug.js`
- Required middleware/config/redis/logging/constants/util dependencies

Excluded:
- Messaging channels, worker runtime, polling APIs unrelated to Redis Viewer feature extraction.
