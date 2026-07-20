# Setup Guide

## Prerequisites
- Node.js 20+
- Docker Desktop (optional, recommended)
- Redis (local or container)

## Option A: Run with Docker Compose
1. Copy `.env.example` to `.env`.
2. Update `DEBUG_API_KEY` in `.env`.
3. Run:

```bash
docker compose up --build
```

4. Open:
- UI: `http://localhost:8081/v1/mca/public/index.html`
- Health: `http://localhost:8081/health`

## Option B: Run Locally Without Docker
1. Start Redis locally on `localhost:6379`.
2. In `backend/`, copy `.env.example` to `.env` and set `REDIS_URL=redis://localhost:6379`.
3. Install and run:

```bash
cd backend
npm install
npm run dev
```

4. Open the UI from backend static route:
- `http://localhost:8080/v1/mca/public/index.html`

## First-Time Flow
1. Enter API base URL: `/v1/mca/api` (or `http://localhost:8081/v1/mca/api` for Docker).
2. Enter your debug key.
3. Click **Seed Demo Data**.
4. Click **Refresh**.
5. Inspect, export, edit `provdata` keys, and delete demo keys.
