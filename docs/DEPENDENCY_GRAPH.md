# Redis Viewer Dependency Graph

This graph is for the extracted Redis Viewer feature path, starting from UI and debug API.

## Entry Points

- Frontend: [public/redis-viewer.html](../../messaging-lite/public/redis-viewer.html) copied to [frontend/redis-viewer.html](../frontend/redis-viewer.html)
- Backend bootstrap: [backend/src/server.js](../backend/src/server.js)
- Debug routes: [backend/src/api/debug.js](../backend/src/api/debug.js)

## Direct Dependencies from debug.js

- [backend/src/infrastructure/middleware/debug-auth-middleware.js](../backend/src/infrastructure/middleware/debug-auth-middleware.js)
- [backend/src/infrastructure/database/redis.js](../backend/src/infrastructure/database/redis.js)
- [backend/src/domains/users/user-manager.js](../backend/src/domains/users/user-manager.js)
- [backend/src/domains/sessions/session-manager.js](../backend/src/domains/sessions/session-manager.js)
- [backend/src/domains/messaging/storage/message-store.js](../backend/src/domains/messaging/storage/message-store.js)
- [backend/src/domains/messaging/storage/standard-message-store.js](../backend/src/domains/messaging/storage/standard-message-store.js)
- [backend/src/shared/services/shortlink-service.js](../backend/src/shared/services/shortlink-service.js)
- [backend/src/shared/constants/constants.js](../backend/src/shared/constants/constants.js)
- [backend/src/shared/legacy/logger.js](../backend/src/shared/legacy/logger.js)

## Indirect Dependencies

- Debug auth config loading:
  - [backend/src/infrastructure/config/config-loader.js](../backend/src/infrastructure/config/config-loader.js)
  - [backend/config/default.js](../backend/config/default.js)
  - [backend/config/dev.js](../backend/config/dev.js)
  - [backend/config/stage.js](../backend/config/stage.js)
  - [backend/config/prod.js](../backend/config/prod.js)

- Logger/runtime config:
  - [backend/config/logging-local.json](../backend/config/logging-local.json)
  - [backend/config/logging-docker.json](../backend/config/logging-docker.json)
  - [backend/src/shared/utils/message-utils.js](../backend/src/shared/utils/message-utils.js)

- Session manager event references:
  - [backend/src/infrastructure/events/event-bus.js](../backend/src/infrastructure/events/event-bus.js)
  - [backend/src/infrastructure/events/event-types.js](../backend/src/infrastructure/events/event-types.js)
  - [backend/src/infrastructure/events/event-validator.js](../backend/src/infrastructure/events/event-validator.js)

## Runtime Diagram

```mermaid
flowchart LR
  UI[redis-viewer.html] --> API[/v1/mca/api/debug/redis/*]
  API --> D[debug.js routes]
  D --> A[debug-auth-middleware.js]
  D --> R[redis.js wrapper]
  D --> U[user-manager.js]
  D --> S[session-manager.js]
  D --> M[message-store.js]
  D --> SM[standard-message-store.js]
  D --> SL[shortlink-service.js]
  U --> R
  S --> R
  M --> R
  SM --> R
  SL --> R
  A --> CL[config-loader.js]
  CL --> CFG[backend/config/*.js]
  R --> Redis[(Redis)]
```
