/**
 * Default Configuration
 * 
 * Base configuration for all environments.
 * Override in environment-specific files (dev.js, stage.js, prod.js).
 */

module.exports = {
  server: {
    port: process.env.PORT || 8080,
    host: '0.0.0.0',
    corsOrigins: ['*'], // Override in production
    requestTimeout: 30000
  },

  redis: {
    host: 'localhost',
    port: 6379,
    password: null,
    db: 0,
    keyPrefix: '',
    connectTimeout: 10000,
    maxRetriesPerRequest: 3,
    enableReadyCheck: true,
    lazyConnect: false
  },

  vaService: {
    baseUrl: 'https://staging.api.cloud.247-inc.net/v1/virtualagents/',
    timeout: 30000,
    retries: 3,
    retryDelay: 1000
  },

  assistService: {
    baseUrl: 'https://staging.api.247-inc.net/visitorService/v3/',
    timeout: 30000,
    retries: 3,
    retryDelay: 1000
  },

  mssService: {
    baseUrl: 'https://mss.staging.example.com',
    timeout: 10000
  },

  logging: {
    level: 'debug',
    prettyPrint: true
  },

  features: {
    enableEventBus: false, // Feature flag: enable event-driven architecture
    enableMetrics: false,
    enableTracing: false
  },

  security: {
    rateLimiting: {
      enabled: true,
      windowMs: 60000, // 1 minute
      maxRequests: 100
    },
    // Debug API key for /api/debug endpoints (overridden in environment configs)
    debugApiKey: process.env.DEBUG_API_KEY
  },

  channels: {
    apple: {
      enabled: true,
      webhookPath: '/api/:brandId/apple/webhook'
    },
    sms: {
      enabled: true,
      webhookPath: '/api/:brandId/sms/webhook'
    },
    standard: {
      enabled: true,
      webhookPath: '/api/:brandId/standard/webhook',
      websocketPath: '/ws'
    }
  }
};
