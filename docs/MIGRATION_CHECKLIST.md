# Migration Checklist (messaging-lite -> standalone redis-viewer)

## Scope and Isolation
- [ ] No imports from `messaging-lite` source modules.
- [ ] No dependency on `messaging-lite` package scripts.
- [ ] Own env file and docker-compose.
- [ ] Own docs and API contract.

## Parity
- [ ] Key listing (prefixed and all).
- [ ] Key detail decode for string/hash/list/set/zset/stream.
- [ ] Special semantic handling for bitmap/hyperloglog/geo.
- [ ] Export endpoint.
- [ ] Delete endpoint.
- [ ] Provdata-only edit endpoint with TTL preservation.
- [ ] Demo seed endpoint for realistic data.

## Security
- [ ] Validate API key middleware behavior in dev and prod.
- [ ] Confirm rate limit values by env.
- [ ] Optional IP whitelist tested.

## Runtime Validation
- [ ] `/health` returns OK.
- [ ] UI opens via backend static route.
- [ ] Seed flow succeeds from UI.
- [ ] Key details load reliably (no intermittent 429 under normal use).
- [ ] Export download succeeds.

## Operational Readiness
- [ ] Docker compose up and down documented.
- [ ] Local dev run documented.
- [ ] .env.example complete and accurate.
- [ ] Hand-off docs reviewed by team.
