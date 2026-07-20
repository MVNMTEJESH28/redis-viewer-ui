/**
 * Minimal Redis client wrapper for Redis Viewer
 * Supports both standalone and cluster modes
 */

const Redis = require('ioredis');

let redisClient = null;

/**
 * Initialize Redis connection
 */
async function initializeRedis() {
  const redisMode = process.env.REDIS_MODE || 'standalone';
  const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
  const redisPassword = process.env.REDIS_PASSWORD;

  console.log(`[Redis] Initializing ${redisMode} mode at ${redisUrl}`);

  if (redisMode === 'cluster') {
    const clusterNodes = redisUrl.split(',').map((url) => {
      const urlObj = new URL(url);
      return {
        host: urlObj.hostname,
        port: parseInt(urlObj.port, 10) || 6379
      };
    });
    redisClient = new Redis.Cluster(clusterNodes, { password: redisPassword });
  } else {
    redisClient = new Redis(redisUrl);
  }

  redisClient.on('connect', () => {
    console.log('[Redis] Connected successfully');
  });

  redisClient.on('error', (err) => {
    console.error('[Redis] Error:', err.message);
  });

  redisClient.on('close', () => {
    console.warn('[Redis] Connection closed');
  });

  // Test connection
  try {
    await redisClient.ping();
    console.log('[Redis] Connection verified');
  } catch (error) {
    console.error('[Redis] Connection failed:', error.message);
    throw error;
  }

  return redisClient;
}

/**
 * Get Redis client instance
 */
function getRedisClient() {
  if (!redisClient) {
    throw new Error('Redis client not initialized. Call initializeRedis() first.');
  }
  return redisClient;
}

/**
 * Close Redis connection
 */
async function closeRedis() {
  if (redisClient) {
    await redisClient.quit();
    console.log('[Redis] Connection closed');
    redisClient = null;
  }
}

module.exports = {
  initializeRedis,
  getRedisClient,
  closeRedis
};
