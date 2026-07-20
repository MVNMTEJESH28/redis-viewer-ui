# Architecture

```mermaid
flowchart LR
  UI[Frontend UI<br/>index.html] -->|HTTP + x-debug-key| API[Express API<br/>backend/src/server.js]
  API --> AUTH[Debug Auth Middleware]
  API --> ROUTES[Redis Routes]
  ROUTES --> SERVICE[Redis Service]
  ROUTES --> SEED[Demo Data Service]
  SERVICE --> REDIS[(Redis)]
  SEED --> REDIS
```

## Components
- Frontend: single-page viewer for browsing, key inspection, export, delete, and safe edit.
- Backend: Express app with debug APIs under `/v1/mca/api`.
- Auth middleware: validates debug key, optional IP whitelist, in-memory rate limiting.
- Redis layer: ioredis standalone or cluster.
- Data services:
  - `redisService`: scan, inspect, decode by type, update/delete/export.
  - `demoDataService`: seeds realistic keys across types and TTL scenarios.

## Safety Controls
- API key required in non-dev if set.
- Optional IP whitelist.
- In-memory per-IP rate limiting.
- Edit restriction: only keys containing `provdata`.
- TTL preservation on update.
