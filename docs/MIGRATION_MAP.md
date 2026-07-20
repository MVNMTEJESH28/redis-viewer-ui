# Migration Map (Source Extraction)

All paths below are copied from messaging-lite to redis-viewer unless noted.

| Original Path | New Path | Reason Copied | Dependencies | Changes |
|---|---|---|---|---|
| messaging-lite/public/redis-viewer.html | redis-viewer/frontend/redis-viewer.html | Redis Viewer UI | Redis debug API endpoints, sessionStorage auth flow | None (byte-identical) |
| messaging-lite/src/api/debug.js | redis-viewer/backend/src/api/debug.js | Core Redis Viewer debug API behavior/contracts | middleware, redis wrapper, user/session/message/shortlink modules, constants/logger | None (byte-identical) |
| messaging-lite/src/infrastructure/middleware/debug-auth-middleware.js | redis-viewer/backend/src/infrastructure/middleware/debug-auth-middleware.js | Keep debug auth behavior exactly | config-loader, constants, logger | None (byte-identical) |
| messaging-lite/src/infrastructure/database/redis.js | redis-viewer/backend/src/infrastructure/database/redis.js | Keep key prefixing, scan behavior, parsing behavior | ioredis, constants, logger | None (byte-identical) |
| messaging-lite/src/infrastructure/config/config-loader.js | redis-viewer/backend/src/infrastructure/config/config-loader.js | Required by auth middleware | backend/config files | None (byte-identical) |
| messaging-lite/src/shared/constants/constants.js | redis-viewer/backend/src/shared/constants/constants.js | Response/auth/status/TTL/key constants | used across copied modules | None (byte-identical) |
| messaging-lite/src/shared/legacy/logger.js | redis-viewer/backend/src/shared/legacy/logger.js | Preserve logging-side behavior used by copied modules | pino, pino-roll, constants, message-utils | None (byte-identical) |
| messaging-lite/src/shared/utils/message-utils.js | redis-viewer/backend/src/shared/utils/message-utils.js | Required by message stores/logger | none | None (byte-identical) |
| messaging-lite/src/domains/users/user-manager.js | redis-viewer/backend/src/domains/users/user-manager.js | Required by demo dataset creation in debug.js | redis wrapper, constants/logger, uuid | None (byte-identical) |
| messaging-lite/src/domains/sessions/session-manager.js | redis-viewer/backend/src/domains/sessions/session-manager.js | Required by demo dataset/session APIs | redis wrapper, constants/logger, event modules, uuid | None (byte-identical) |
| messaging-lite/src/domains/messaging/storage/message-store.js | redis-viewer/backend/src/domains/messaging/storage/message-store.js | Required by demo dataset/message APIs | redis wrapper, constants/logger, message-utils | None (byte-identical) |
| messaging-lite/src/domains/messaging/storage/standard-message-store.js | redis-viewer/backend/src/domains/messaging/storage/standard-message-store.js | Required by demo dataset/ready queue behavior | redis wrapper, logger, message-utils | None (byte-identical) |
| messaging-lite/src/shared/services/shortlink-service.js | redis-viewer/backend/src/shared/services/shortlink-service.js | Required by demo dataset shortlink key generation | redis wrapper, constants/logger, nanoid | None (byte-identical) |
| messaging-lite/src/infrastructure/events/event-bus.js | redis-viewer/backend/src/infrastructure/events/event-bus.js | Required import chain from session-manager | event-validator, logger | None (byte-identical) |
| messaging-lite/src/infrastructure/events/event-types.js | redis-viewer/backend/src/infrastructure/events/event-types.js | Required import chain from session-manager | none | None (byte-identical) |
| messaging-lite/src/infrastructure/events/event-validator.js | redis-viewer/backend/src/infrastructure/events/event-validator.js | Required import chain from event-bus | none | None (byte-identical) |
| messaging-lite/config/default.js | redis-viewer/backend/config/default.js | config-loader runtime dependency | none | None (byte-identical) |
| messaging-lite/config/dev.js | redis-viewer/backend/config/dev.js | config-loader runtime dependency | none | None (byte-identical) |
| messaging-lite/config/stage.js | redis-viewer/backend/config/stage.js | config-loader runtime dependency | none | None (byte-identical) |
| messaging-lite/config/prod.js | redis-viewer/backend/config/prod.js | config-loader runtime dependency | none | None (byte-identical) |
| messaging-lite/config/logging-local.json | redis-viewer/backend/config/logging-local.json | logger config dependency | logger.js | None (byte-identical) |
| messaging-lite/config/logging-docker.json | redis-viewer/backend/config/logging-docker.json | logger config dependency | logger.js | None (byte-identical) |

## Non-copied Glue (standalone-only)

| File | Purpose | Behavior Impact |
|---|---|---|
| redis-viewer/backend/src/server.js | Standalone bootstrap to initialize Redis, register copied debug routes, and serve copied UI | No change to debug route handlers; only host bootstrap |
| redis-viewer/backend/Dockerfile | Container packaging | No API/UI logic change |
| redis-viewer/docker-compose.yml | Local orchestration | No API/UI logic change |

## Removed Reimplementation Files

The following early standalone reimplementation files were removed so the project uses extracted source only:
- backend/src/config.js
- backend/src/redis/client.js
- backend/src/middleware/debugApiKeyAuth.js
- backend/src/routes/redisRoutes.js
- backend/src/services/redisService.js
- backend/src/services/demoDataService.js
- frontend/index.html
