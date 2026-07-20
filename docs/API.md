# API Reference

Base path: `/v1/mca/api`
Auth header: `x-debug-key: <DEBUG_API_KEY>`

## GET /debug/redis/keys
List keys from Redis.

Query params:
- `all=true|false` (default false): if true, scans all keys; otherwise scans only configured prefix.

Response:
- `success`
- `keys` or `allKeys`
- `count`
- `prefix`

## GET /debug/redis/search
Search keys by substring.

Query params:
- `q=<substring>`
- `all=true|false`

## GET /debug/redis/key/:key
Get key details including type, ttl, and decoded value.

## PUT /debug/redis/key/:key
Update key value.

Body:
```json
{
  "type": "string|hash",
  "value": "..."
}
```

Notes:
- Only keys containing `provdata` are editable.
- TTL is preserved if key currently has TTL > 0.

## DELETE /debug/redis/key/:key
Delete key.

## GET /debug/redis/export
Export all prefixed keys as one JSON payload.

## POST /debug/redis/demo-dataset
Seed realistic multi-type demo data for Redis Viewer.
