/**
 * Development Environment Configuration
 */

module.exports = {
  redis: {
    mode: 'standalone', // Use standalone Redis in development
    url: process.env.REDIS_URL || 'redis://localhost:6379'
  },

  logging: {
    level: 'debug',
    prettyPrint: true
  },

  features: {
    enableEventBus: true, // Enable in dev for testing
    enableMetrics: true,
    enableTracing: true
  },

  security: {
    rateLimiting: {
      enabled: false // Disable in dev
    },
    // Debug API key for /api/debug endpoints
    // For dev: using a fixed key for convenience (DO NOT USE IN PRODUCTION)
    debugApiKey: process.env.DEBUG_API_KEY || '84511462a7c16958f3b71c699cdb05bed68ad300f7c2d60cab01f38793110585'
  }
};
