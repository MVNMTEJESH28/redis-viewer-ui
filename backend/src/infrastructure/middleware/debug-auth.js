/**
 * Minimal Debug API Authentication Middleware
 * Validates x-debug-key header against DEBUG_API_KEY environment variable
 */

const DEBUG_API_KEY = process.env.DEBUG_API_KEY || 'change-me-in-production';

/**
 * Validate debug API key configuration at startup
 */
function validateDebugAuthConfig() {
  if (!DEBUG_API_KEY || DEBUG_API_KEY === 'change-me-in-production') {
    const env = process.env.NODE_ENV || 'development';
    const message = `CRITICAL: DEBUG_API_KEY not configured for ${env}`;
    console.error(message);
    
    if (env === 'production' || env === 'stage') {
      throw new Error(`${message}. Debug endpoints will be DISABLED.`);
    }
    
    console.warn(`${message}. Debug endpoints will reject all requests.`);
    return false;
  }

  if (DEBUG_API_KEY.length < 32) {
    throw new Error(`DEBUG_API_KEY too short. Must be at least 32 characters.`);
  }

  console.log(`[Auth] Debug API key configured (${DEBUG_API_KEY.length} chars)`);
  return true;
}

/**
 * Authentication middleware for debug endpoints
 */
function debugAuth() {
  return (req, res, next) => {
    const providedKey = req.headers['x-debug-key'] || req.query.debug_key;

    if (!providedKey || providedKey !== DEBUG_API_KEY) {
      console.warn('[Auth] Unauthorized access attempt');
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    next();
  };
}

module.exports = {
  validateDebugAuthConfig,
  debugAuth
};
