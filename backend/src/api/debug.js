/**
 * Minimal Debug API - Redis Viewer Endpoints Only
 * Only includes endpoints used by redis-viewer.html frontend
 */

const redis = require('../infrastructure/database/redis');
const { debugAuth } = require('../infrastructure/middleware/debug-auth');

/**
 * SCAN all keys matching pattern (cluster-safe)
 */
async function scanAllKeys(pattern = '*') {
  const client = redis.getRedisClient();
  const keys = [];
  let cursor = '0';

  do {
    const [newCursor, scannedKeys] = await client.scan(
      cursor,
      'MATCH',
      pattern,
      'COUNT',
      100
    );
    cursor = newCursor;
    keys.push(...scannedKeys);
  } while (cursor !== '0');

  return keys;
}

/**
 * Register minimal debug routes (viewer endpoints only)
 */
function registerDebugRoutes(app, basePath = '') {
  console.log(`[API] Registering Redis Viewer endpoints at ${basePath}/api/debug`);

  const auth = debugAuth();

  /**
   * GET /api/debug/redis/keys
   * List all Redis keys with type information
   */
  app.get(`${basePath}/api/debug/redis/keys`, auth, async (req, res) => {
    try {
      const client = redis.getRedisClient();
      const keyPrefix = process.env.REDIS_KEY_PREFIX || '';
      const fetchAll = req.query.all === 'true';

      // Fetch pattern
      const pattern = fetchAll ? '*' : (keyPrefix ? `${keyPrefix}*` : '*');
      const rawKeys = await scanAllKeys(pattern);

      // Get type for each key
      const keys = await Promise.all(rawKeys.map(async (rawKey) => {
        const type = await client.type(rawKey);
        return { key: rawKey, type };
      }));

      const response = fetchAll
        ? { success: true, allKeys: keys, count: keys.length, prefix: keyPrefix }
        : { success: true, keys, count: keys.length, prefix: keyPrefix };

      res.json(response);
    } catch (error) {
      console.error('[API] Error fetching keys:', error.message);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  /**
   * GET /api/debug/redis/key/:key
   * Get detailed information about a specific Redis key
   */
  app.get(`${basePath}/api/debug/redis/key/:key`, auth, async (req, res) => {
    try {
      const client = redis.getRedisClient();
      const redisKey = decodeURIComponent(req.params.key);
      const type = await client.type(redisKey);
      const ttl = await client.ttl(redisKey);

      let value;

      if (type === 'string') {
        const raw = await client.get(redisKey);
        try {
          value = JSON.parse(raw);
        } catch {
          value = raw;
        }
      } else if (type === 'hash') {
        const raw = await client.hgetall(redisKey);
        value = {};
        for (const [field, val] of Object.entries(raw)) {
          try {
            value[field] = JSON.parse(val);
          } catch {
            value[field] = val;
          }
        }
      } else if (type === 'list') {
        const raw = await client.lrange(redisKey, 0, -1);
        value = raw.map(item => {
          try {
            return JSON.parse(item);
          } catch {
            return item;
          }
        });
      } else if (type === 'zset') {
        const members = await client.zrange(redisKey, 0, -1, 'WITHSCORES');
        value = [];
        for (let i = 0; i < members.length; i += 2) {
          let member;
          try {
            member = JSON.parse(members[i]);
          } catch {
            member = members[i];
          }
          value.push({ member, score: parseFloat(members[i + 1]) });
        }
      } else if (type === 'set') {
        const raw = await client.smembers(redisKey);
        value = raw.map(item => {
          try {
            return JSON.parse(item);
          } catch {
            return item;
          }
        });
      } else {
        value = null;
      }

      res.json({ success: true, key: redisKey, type, ttl, value });
    } catch (error) {
      console.error('[API] Error fetching key:', error.message);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  /**
   * GET /api/debug/redis/export
   * Export all Redis keys and values as JSON
   */
  app.get(`${basePath}/api/debug/redis/export`, auth, async (req, res) => {
    try {
      const client = redis.getRedisClient();
      const keyPrefix = process.env.REDIS_KEY_PREFIX || '';

      // Only fetch prefixed keys (or all if no prefix)
      const pattern = keyPrefix ? `${keyPrefix}*` : '*';
      const rawKeys = await scanAllKeys(pattern);

      const allData = {};
      let successCount = 0;
      let errorCount = 0;

      for (const redisKey of rawKeys) {
        try {
          const type = await client.type(redisKey);
          const ttl = await client.ttl(redisKey);
          let value;

          if (type === 'string') {
            const raw = await client.get(redisKey);
            try {
              value = JSON.parse(raw);
            } catch {
              value = raw;
            }
          } else if (type === 'hash') {
            const raw = await client.hgetall(redisKey);
            value = {};
            for (const [field, val] of Object.entries(raw)) {
              try {
                value[field] = JSON.parse(val);
              } catch {
                value[field] = val;
              }
            }
          } else if (type === 'list') {
            const raw = await client.lrange(redisKey, 0, -1);
            value = raw.map(item => {
              try {
                return JSON.parse(item);
              } catch {
                return item;
              }
            });
          } else if (type === 'zset') {
            const members = await client.zrange(redisKey, 0, -1, 'WITHSCORES');
            value = [];
            for (let i = 0; i < members.length; i += 2) {
              let member;
              try {
                member = JSON.parse(members[i]);
              } catch {
                member = members[i];
              }
              value.push({ member, score: parseFloat(members[i + 1]) });
            }
          } else if (type === 'set') {
            const raw = await client.smembers(redisKey);
            value = raw.map(item => {
              try {
                return JSON.parse(item);
              } catch {
                return item;
              }
            });
          } else {
            value = null;
          }

          allData[redisKey] = { type, ttl, value };
          successCount++;
        } catch (error) {
          console.error('[API] Error exporting key:', error.message);
          errorCount++;
        }
      }

      const exportData = {
        metadata: {
          exportedAt: new Date().toISOString(),
          exportedBy: 'Redis Viewer API',
          totalKeys: rawKeys.length,
          successfulKeys: successCount,
          failedKeys: errorCount,
          prefix: keyPrefix
        },
        keys: allData
      };

      res.json({ success: true, data: exportData });
    } catch (error) {
      console.error('[API] Error exporting data:', error.message);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  /**
   * DELETE /api/debug/redis/key/:key
   * Delete a specific Redis key
   */
  app.delete(`${basePath}/api/debug/redis/key/:key`, auth, async (req, res) => {
    try {
      const client = redis.getRedisClient();
      const redisKey = decodeURIComponent(req.params.key);

      await client.del(redisKey);
      console.log(`[API] Deleted key: ${redisKey}`);

      res.json({ success: true, message: 'Key deleted successfully' });
    } catch (error) {
      console.error('[API] Error deleting key:', error.message);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  /**
   * PUT /api/debug/redis/key/:key
   * Edit a Redis key
   */
  app.put(`${basePath}/api/debug/redis/key/:key`, auth, async (req, res) => {
    try {
      const client = redis.getRedisClient();
      const { type, value } = req.body;
      const redisKey = decodeURIComponent(req.params.key);

      console.log(`[API] Updating key: ${redisKey}`);

      // Get current TTL to preserve it
      const currentTTL = await client.ttl(redisKey);

      if (type === 'string') {
        const valueToStore = typeof value === 'object' ? JSON.stringify(value) : value;
        await client.set(redisKey, valueToStore);
      } else if (type === 'hash') {
        await client.del(redisKey);
        const fields = {};
        for (const [field, val] of Object.entries(value)) {
          fields[field] = typeof val === 'object' ? JSON.stringify(val) : val;
        }
        await client.hset(redisKey, fields);
      } else if (type === 'list') {
        await client.del(redisKey);
        if (Array.isArray(value) && value.length > 0) {
          const items = value.map((item) => (typeof item === 'object' ? JSON.stringify(item) : item));
          await client.rpush(redisKey, ...items);
        }
      } else if (type === 'set') {
        await client.del(redisKey);
        if (Array.isArray(value) && value.length > 0) {
          const members = value.map((item) => (typeof item === 'object' ? JSON.stringify(item) : item));
          await client.sadd(redisKey, ...members);
        }
      } else if (type === 'zset') {
        await client.del(redisKey);
        if (Array.isArray(value) && value.length > 0) {
          const args = [];
          for (const item of value) {
            args.push(item.score, typeof item.member === 'object' ? JSON.stringify(item.member) : item.member);
          }
          await client.zadd(redisKey, ...args);
        }
      } else {
        return res.status(400).json({
          success: false,
          error: `Editing not supported for type: ${type}. Only string, hash, list, set, and zset types can be edited.`
        });
      }

      // Restore TTL if it existed
      if (currentTTL > 0) {
        await client.expire(redisKey, currentTTL);
      }

      res.json({ success: true, message: 'Key updated successfully', key: redisKey });
    } catch (error) {
      console.error('[API] Error updating key:', error.message);
      res.status(500).json({ success: false, error: error.message });
    }
  });
}

module.exports = {
  registerDebugRoutes
};
