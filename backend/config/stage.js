/**
 * Staging Environment Configuration
 */

module.exports = {
  redis: {
    mode: 'cluster', // Use cluster Redis in staging
    primary: {
      host: process.env.REDIS_PRIMARY_HOST || 'stg-msg-dse01.shared.stg.usw1.cloud.247-inc.net',
      port: parseInt(process.env.REDIS_PRIMARY_PORT, 10) || 6379
    },
    secondary: {
      host: process.env.REDIS_SECONDARY_HOST || 'stg-msg-dse02.shared.stg.usw1.cloud.247-inc.net',
      port: parseInt(process.env.REDIS_SECONDARY_PORT, 10) || 6379
    },
    standby: {
      host: process.env.REDIS_STANDBY_HOST || 'stg-msg-dse03.shared.stg.usw1.cloud.247-inc.net',
      port: parseInt(process.env.REDIS_STANDBY_PORT, 10) || 6379
    }
  },

  server: {
    corsOrigins: ['https://staging.example.com']
  },

  logging: {
    level: 'debug',
    prettyPrint: false // JSON only in stage
  },

  features: {
    enableEventBus: false, // Disable until tested
    enableMetrics: true,
    enableTracing: true
  },

  security: {
    rateLimiting: {
      enabled: true,
      windowMs: 60000,
      maxRequests: 100
    },
    // Debug API key for /api/debug endpoints - MUST be set via DEBUG_API_KEY env var
    // No default in stage/prod for security - startup will fail if not set
    debugApiKey: process.env.DEBUG_API_KEY
  }
};
