/**
 * Shared utilities for Edge Functions
 * Security: Common functions for preventing XSS, validating input, etc.
 */

/**
 * Escape HTML to prevent XSS attacks
 */
export function escapeHtml(text: string): string {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Extract client IP from request headers
 * Supports X-Forwarded-For and X-Real-IP headers
 */
export function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  const realIp = req.headers.get("x-real-ip");
  if (realIp) {
    return realIp;
  }

  return "unknown";
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Generic CORS headers for edge functions
 */
export const getCorsHeaders = () => ({
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
});

/**
 * Create error response with generic message
 */
export function createErrorResponse(
  message: string,
  status: number = 500,
  corsHeaders?: Record<string, string>
) {
  return new Response(
    JSON.stringify({ error: message }),
    {
      status,
      headers: { "Content-Type": "application/json", ...(corsHeaders || getCorsHeaders()) },
    }
  );
}

/**
 * Create success response
 */
export function createSuccessResponse(
  data: Record<string, any>,
  status: number = 200,
  corsHeaders?: Record<string, string>
) {
  return new Response(
    JSON.stringify(data),
    {
      status,
      headers: { "Content-Type": "application/json", ...(corsHeaders || getCorsHeaders()) },
    }
  );
}

/**
 * Security: Log errors safely without exposing sensitive info
 */
export function logError(
  context: string,
  error: unknown,
  isDevelopment: boolean = false
) {
  if (isDevelopment) {
    console.error(`[${context}]`, error);
  } else {
    // Production: only log that an error occurred, not details
    console.error(`[${context}] Operation failed`, {
      timestamp: new Date().toISOString(),
      context,
    });
  }
}

/**
 * Validate string length
 */
export function isValidLength(
  text: string,
  min: number = 0,
  max: number = 1000
): boolean {
  return text.length >= min && text.length <= max;
}

/**
 * Validate CSRF token format and matching
 * Token should be a 64-character hex string
 */
export function isValidCsrfToken(
  token: string | undefined,
  headerToken: string | null
): boolean {
  if (!token || !headerToken) {
    return false;
  }

  // Check if token is valid format (64 hex characters)
  const hexRegex = /^[a-f0-9]{64}$/i;
  if (!hexRegex.test(token)) {
    return false;
  }

  // Tokens must match
  return token === headerToken;
}
