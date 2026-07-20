/**
 * Constants for messaging-lite service
 */

// Channel Types
const CHANNELS = {
  APPLE: 'apple',
  SMS: 'sms',
  STANDARD: 'standard',
  UDENG: 'udeng'
};

// IDM/LoadData Key Types
const IDM_KEY_TYPES = {
  channel: 'MESSAGING'
};

// Message Types
const MESSAGE_TYPES = {
  TEXT: 'text',
  IMAGE: 'image',
  FILE: 'file',
  WEBFORM: 'webform',
  SURVEY: 'survey',
  CARD: 'card',
  TYPING_ON: 'typing_on',
  TYPING_OFF: 'typing_off'
};

// Session States
const SESSION_STATES = {
  ACTIVE: 'active',
  WAITING: 'waiting',
  RESOLVED: 'resolved',
  TRANSFERRED: 'transferred'
};

// Routing Destinations
const ROUTING_DESTINATIONS = {
  VA: 'va',
  ASSIST: 'assist',
  ASSIST_QUEUE: 'assist_queue', // Waiting for agent to join
  CONCIERGE: 'concierge', // Agentic Runtime (AR)
  UNKNOWN: 'unknown'
};

// VA States
const VA_STATES = {
  ACTIVE: 'active',
  ESCALATING: 'escalating',
  ENDED: 'ended'
};

// Assist States
const ASSIST_STATES = {
  PENDING: 'pending',     // Waiting for agent
  ACTIVE: 'active',       // Agent handling
  RESOLVED: 'resolved',   // Agent ended
  FAILED: 'failed'        // API failure
};

// Escalation Reasons
const ESCALATION_REASONS = {
  CUSTOMER_REQUESTED: 'customer_requested',
  VA_UNABLE: 'va_unable',
  BUSINESS_RULE: 'business_rule',
  MANUAL: 'manual_escalation'
};

// Assist Interaction Priorities
const ASSIST_PRIORITIES = {
  NORMAL: 'NORMAL',
  HIGH: 'HIGH',
  URGENT: 'URGENT'
};

// Assist Interaction Termination Reasons
const TERMINATION_REASONS = {
  INTERACTION_COMPLETION: 'INTERACTION_COMPLETION',
  TRANSFER_TO_QUEUE: 'TRANSFER_TO_QUEUE',
  TRANSFER_TO_AGENT: 'TRANSFER_TO_AGENT',
  OWNER_TERMINATED_AS_VISITOR_IDLE: 'OWNER_TERMINATED_AS_VISITOR_IDLE',
  VISITOR_TERMINATED: 'VISITOR_TERMINATED',
  UNCLASSIFIED_FAILURE: 'UNCLASSIFIED_FAILURE',
  MARK_INACTIVE: 'MARK_INACTIVE'
};

// Default system messages (used when MSS config not available)
// These are prefixed with - when used
const DEFAULT_SYSTEM_MESSAGES = {
  'escalating_please_wait_message': 'Connecting you to an agent...',
  'escalated_agent_available_message': '{agentName} will help you, and you\'ll get a notification as soon as they respond.',
  'agent_unavailable_non_working_hours': 'Our customer service team is currently unavailable. Please try again later.',
  'chat_transferred_message': 'This chat has been transferred to help you better.',
  'chat_queue_transfer_message': 'This chat has been transferred to help you better.',
  'chat_agent_transfer_message': 'This chat has been transferred to help you better.',
  'chat_ended_message': 'The agent has left the chat session. We are ready to help you with any more questions you may have in future.',
  'technical_problems_message': 'We\'re sorry, our system has encountered a technical issue. We request you to retry after some time.',
  'auto_closure_message': 'Thank you for chatting with us! The chat has been closed by system automatically as we have not heard back from you since the last interaction. If you need any further assistance, just reply to this message.'
};

// Error Codes
const ERROR_CODES = {
  INVALID_REQUEST: 'INVALID_REQUEST',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  TOO_MANY_REQUESTS: 'TOO_MANY_REQUESTS',
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  INVALID_SIGNATURE: 'INVALID_SIGNATURE',
  INVALID_JWT: 'INVALID_JWT',
  BRAND_NOT_FOUND: 'BRAND_NOT_FOUND',
  CONFIGURATION_ERROR: 'CONFIGURATION_ERROR',
  REDIS_ERROR: 'REDIS_ERROR',
  MSS_ERROR: 'MSS_ERROR',
  CARD_FETCH_ERROR: 'CARD_FETCH_ERROR',
  CONCIERGE_CONFIG_MISSING: 'CONCIERGE_CONFIG_MISSING',
  CONCIERGE_ERROR: 'CONCIERGE_ERROR'
};

// HTTP Status Codes
const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NO_CONTENT: 204,
  REDIRECT: 307,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503
};

// Timeouts (milliseconds)
const TIMEOUTS = {
  APPLE_WEBHOOK: 20000,    // 20 seconds
  SMS_WEBHOOK: 30000,       // 30 seconds
  STANDARD_WEBHOOK: 30000,  // 30 seconds
  MSS_REQUEST: 5000,        // 5 seconds
  VA_REQUEST: 10000,        // 10 seconds
  ASSIST_REQUEST: 10000,    // 10 seconds
  CONCIERGE_REQUEST: 30000, // 30 seconds (default, overridden by MSS)
  REDIS_OPERATION: 5000     // 5 seconds
};

// TTL Values (seconds)
const TTL = {
  SESSION: 172800,          // 48 hours
  USER_PROFILE: 2592000,    // 30 days
  MESSAGE_HISTORY: 604800,  // 7 days
  MSS_CONFIG: 600,          // 10 minutes
  WEBFORM: 3600,            // 1 hour
  SURVEY: 2592000,          // 30 days
  MESSENGER_TOKEN: 2592000, // 30 days
  ASSIST_INTERACTION: 604800, // 7 days
  CONCIERGE_CONVERSATION: 604800 // 7 days
};

// Limits
const LIMITS = {
  MAX_MESSAGE_SIZE: 10240,  // 10KB
  MAX_ATTACHMENT_SIZE: 10485760,  // 10MB
  MAX_HISTORY_MESSAGES: 100,
  MAX_WEBFORM_FIELDS: 20,
  MAX_SURVEY_QUESTIONS: 20
};

// Redis Key Patterns
const REDIS_KEYS = {
  // Legacy pattern (external ID based) - deprecated
  USER: 'user:{brandId}:{userId}',

  // Dual Identity System - External to Internal Mapping
  USER_EXTERNAL_TO_INTERNAL: 'user:{brandId}:{externalUserId}:internal',

  // Internal User Profile (UUID-based, PII-safe)
  USER_INTERNAL_PROFILE: 'user:internal:{internalUserId}:profile',

  // Internal User Session Mapping
  USER_INTERNAL_SESSION: 'user:internal:{internalUserId}:session',

  // Brand User Set (for listing/management)
  BRAND_USERS: 'brand:{brandId}:users',

  // Cross-Channel Messenger Mappings
  MESSENGER_TOKEN: 'messenger:{messengerType}:{platformToken}:internal',

  // Session Data
  SESSION: 'session:{sessionId}',

  // Message Storage
  MESSAGES: 'messages:{sessionId}',

  // Connection Index (Standard channel long-polling)
  CONNECTION_INDEX: 'connection:{connectionId}',

  // Assist Interaction Metadata
  ASSIST_INTERACTION: 'assist:interaction:{assistInteractionId}',
  ASSIST_INTERACTION_HISTORY: 'assist:interaction:{assistInteractionId}:history',

  // Concierge Conversation Metadata
  CONCIERGE_CONVERSATION: 'concierge:conversation:{conciergeConversationId}',

  // Other Keys
  BRAND_MAPPING: 'brandMapping:{appleBusinessId}',
  MSS_CONFIG: 'provdata:{brandId}',
  MSS_CARDS: 'cards:{brandId}',
  WEBFORM: 'webform:{token}',
  SURVEY: 'survey:{surveyId}',
  SHORTLINK: 'shortlink:{token}'
};


const LOG_LABELS = {
  RAW_INCOMING_PAYLOAD_REQ: 'RAW:INBOUND:REQ',
  RAW_INCOMING_PAYLOAD_RES: 'RAW:INBOUND:RES',
  RAW_OUTGOING_PAYLOAD_REQ: 'RAW:OUTBOUND:REQ',
  RAW_OUTGOING_PAYLOAD_RES: 'RAW:OUTBOUND:RES'
};

// PCI Redaction Patterns
const PCI_PATTERNS = {
  CREDIT_CARD: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g,
  SSN: /\b\d{3}-\d{2}-\d{4}\b/g,
  PASSWORD: /"password"\s*:\s*"[^"]*"/gi,
  CVV: /\bcvv\d{3,4}\b/gi
};

// Build environment-specific Content-Security-Policy
function buildContentSecurityPolicy() {
  const env = process.env.NODE_ENV || 'production';
  const CDN1 = 'https://d2j8jkom7xmn9n.cloudfront.net';
  const CDN2 = 'https://d1af033869koo7.cloudfront.net';
  const CANVAS_CDN = 'https://canvas-cdn.cloud.247-inc.net';
  const CANVAS_CDN_CAC = 'https://canvas-cdn.cac.247-inc.net';
  const PROD_API = 'https://api.cloud.247-inc.net';
  const STAGING_API = 'https://staging.api.cloud.247-inc.net';

  // Base directives common to all envs
  const base = [
    'default-src \'self\'',
    'style-src \'self\' \'unsafe-inline\'',
    `img-src 'self' data: https: ${CDN1} ${CDN2} ${CANVAS_CDN}`,
    `frame-src 'self' ${CDN1} ${CDN2} ${CANVAS_CDN}`
  ];

  if (env === 'development') {
    return [
      ...base,
      'script-src \'self\' \'unsafe-inline\' \'unsafe-eval\'',
      `script-src-elem 'self' 'unsafe-inline' http://localhost:3000 ${CDN1} ${CDN2} ${CANVAS_CDN}`,
      'worker-src \'self\' blob:',
      `connect-src 'self' http://localhost:8080 http://localhost:3000 ${STAGING_API} ${PROD_API} ${CDN1} ${CDN2} ${CANVAS_CDN} ${CANVAS_CDN_CAC}`
    ].join('; ');
  } else if (env === 'staging') {
    return [
      ...base,
      `script-src 'self' 'unsafe-inline' 'unsafe-eval' ${CDN1} ${CDN2} ${CANVAS_CDN}`,
      `script-src-elem 'self' 'unsafe-inline' ${CDN1} ${CDN2} ${CANVAS_CDN}`,
      'worker-src \'self\' blob:',
      `connect-src 'self' ${STAGING_API} ${PROD_API} ${CDN1} ${CDN2} ${CANVAS_CDN} ${CANVAS_CDN_CAC}`
    ].join('; ');
  } else {
    // production (base should be sufficient, allow API/CDN via envs)
    return [
      ...base,
      `script-src 'self' 'unsafe-inline' 'unsafe-eval' ${CDN1} ${CDN2} ${CANVAS_CDN}`,
      `script-src-elem 'self' 'unsafe-inline' ${CDN1} ${CDN2} ${CANVAS_CDN}`,
      'worker-src \'self\' blob:',
      `connect-src 'self' ${CDN1} ${CDN2} ${CANVAS_CDN} ${CANVAS_CDN_CAC} ${PROD_API}`
    ].join('; ');
  }
}

// Security Headers
const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Content-Security-Policy': buildContentSecurityPolicy(),
  'Cache-Control': 'no-store',
  'Pragma': 'no-cache'
};

// Assist API Defaults
const ASSIST_DEFAULTS = {
  SERVICE_URL: 'https://staging.api.cloud.247-inc.net/visitorService/v3',
  CLIENT_ID: 'nemo-client-westmarine'
};

module.exports = {
  CHANNELS,
  MESSAGE_TYPES,
  SESSION_STATES,
  ROUTING_DESTINATIONS,
  VA_STATES,
  ASSIST_STATES,
  ESCALATION_REASONS,
  ASSIST_PRIORITIES,
  TERMINATION_REASONS,
  DEFAULT_SYSTEM_MESSAGES,
  ERROR_CODES,
  HTTP_STATUS,
  TIMEOUTS,
  TTL,
  LIMITS,
  REDIS_KEYS,
  PCI_PATTERNS,
  SECURITY_HEADERS,
  ASSIST_DEFAULTS,
  IDM_KEY_TYPES,
  LOG_LABELS
};
