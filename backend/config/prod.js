/**
 * Production Environment Configuration
 */

module.exports = {
  redis: {
    mode: 'cluster', // Use cluster Redis in production
    primary: {
      host: process.env.REDIS_PRIMARY_HOST,
      port: parseInt(process.env.REDIS_PRIMARY_PORT, 10) || 6379
    },
    secondary: {
      host: process.env.REDIS_SECONDARY_HOST,
      port: parseInt(process.env.REDIS_SECONDARY_PORT, 10) || 6379
    },
    standby: {
      host: process.env.REDIS_STANDBY_HOST,
      port: parseInt(process.env.REDIS_STANDBY_PORT, 10) || 6379
    }
  },

  server: {
    corsOrigins: ['https://app.example.com', 'https://widget.example.com']
  },

  logging: {
    level: 'error', // Error-only in production
    prettyPrint: false
  },

  features: {
    enableEventBus: false, // Disable until fully tested
    enableMetrics: true,
    enableTracing: true
  },

  security: {
    rateLimiting: {
      enabled: true,
      windowMs: 60000,
      maxRequests: 1000 // Higher limit for production
    },
    // Debug API key for /api/debug endpoints - MUST be set via DEBUG_API_KEY env var
    // No default in production for security
    debugApiKey: process.env.DEBUG_API_KEY
  }
};
