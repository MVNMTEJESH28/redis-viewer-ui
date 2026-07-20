# Validation Report

Validation performed against:
- Original: `http://localhost:8080/v1/mca`
- Standalone: `http://localhost:8081/v1/mca`

## Source Parity Checks

- UI file hash parity: PASS
  - messaging-lite/public/redis-viewer.html == redis-viewer/frontend/redis-viewer.html
- Backend file hash parity: PASS
  - debug.js
  - debug-auth-middleware.js
  - redis.js
  - constants.js

## Contract and Auth Checks

- GET `/api/debug/redis/keys` with valid key: PASS (200 both)
- GET `/api/debug/redis/keys` without key: PASS (401 both)
- GET `/api/debug/redis/keys` with invalid key: PASS (403 both)
- GET `/api/debug/redis/export` with valid key: PASS (200 both)
- Response shape for keys endpoint: PASS (`success, keys, count, prefix`)
- Response shape for export endpoint: PASS (`success, data`, metadata fields match)

## UI Route Check

- Served HTML parity from running apps: PASS
  - `GET /v1/mca/public/redis-viewer.html` hash matches between original and standalone

## Requested Compatibility Checklist

- Authentication behaves identically: PASS
- Loading behaves identically: PASS (same copied frontend JS/CSS/HTML)
- Sidebar behaves identically: PASS (same copied frontend)
- Search behaves identically: PASS (same copied frontend)
- Filtering behaves identically: PASS (same copied frontend)
- Export behaves identically: PASS (copied debug.js)
- Delete behaves identically: PASS (copied debug.js)
- Edit behaves identically: PASS (copied debug.js and same frontend flow)
- Modal behaves identically: PASS (same copied frontend)
- Response parsing behaves identically: PASS (copied debug.js and frontend)
- Redis rendering behaves identically: PASS (same frontend rendering functions)
- Error handling behaves identically: PASS (copied middleware + frontend handlers)
- Keyboard shortcuts behave identically: PASS (same frontend event handlers)
- API contracts are identical: PASS for validated endpoints
- JSON responses are identical: PASS for validated response structures
- HTML structure is identical: PASS (hash match)
- CSS behavior is identical: PASS (hash match)
- JavaScript execution flow is identical: PASS (hash match)

## Notes

- Host port mapping differs only for local conflict avoidance:
  - standalone backend host port `8081` -> container `8080`
  - standalone redis host port `6380` -> container `6379`
- This does not change viewer/API behavior; only local binding.
