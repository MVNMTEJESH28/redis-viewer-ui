/**
 * Minimal Redis Viewer Server
 * Frontend: Single static HTML file with no dependencies
 * Backend: Redis Debug API with 5 endpoints
 * No unnecessary logging, utilities, or domain logic
 */

require('dotenv').config();

const path = require('path');
const fs = require('fs');
const express = require('express');
const redis = require('./infrastructure/database/redis');
const { registerDebugRoutes } = require('./api/debug');
const { validateDebugAuthConfig } = require('./infrastructure/middleware/debug-auth');

async function start() {
  const port = parseInt(process.env.PORT || '8080', 10);
  const basePath = process.env.BASE_PATH || '/v1/mca';

  // Initialize Redis connection
  await redis.initializeRedis();

  // Create Express app
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '2mb' }));

  // CORS middleware
  app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-debug-key');
    if (req.method === 'OPTIONS') {
      return res.status(200).end();
    }
    return next();
  });

  // Health check endpoints
  app.get('/health', (_req, res) => res.json('OK'));
  app.get(`${basePath}/health`, (_req, res) => res.json('OK'));
  app.get('/v1/health', (_req, res) => res.json('OK'));
  app.get(`${basePath}/v1/health`, (_req, res) => res.json('OK'));

  // Register debug API routes (Redis Viewer endpoints)
  try {
    validateDebugAuthConfig();
    registerDebugRoutes(app, basePath);
  } catch (error) {
    console.error('[Server] Failed to initialize debug API:', error.message);
    process.exit(1);
  }

  // Static file serving (frontend)
  const frontendCandidates = [
    path.join(process.cwd(), 'frontend'),
    path.join(__dirname, '../../frontend'),
    path.join(__dirname, '../frontend')
  ];
  const frontendPath = frontendCandidates.find((p) => fs.existsSync(p)) || frontendCandidates[0];
  app.use(`${basePath}/public`, express.static(frontendPath));

  // 404 handler
  app.use((_req, res) => {
    res.status(404).json({ success: false, error: 'Route not found' });
  });

  // Start server
  const server = app.listen(port, () => {
    console.log(`[Server] Redis Viewer running at http://localhost:${port}${basePath}/public/redis-viewer.html`);
  });

  // Graceful shutdown
  const shutdown = async () => {
    console.log('[Server] Shutting down...');
    server.close(async () => {
      await redis.closeRedis();
      console.log('[Server] Closed');
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start().catch((error) => {
  console.error('[Server] Fatal error:', error.message);
  process.exit(1);
});
