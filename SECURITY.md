# Security Documentation - Zormack Site

This document outlines the security measures implemented in the Zormack website application to protect user data and prevent common web vulnerabilities.

## Table of Contents

1. [CSRF Protection](#csrf-protection)
2. [XSS Prevention](#xss-prevention)
3. [Rate Limiting](#rate-limiting)
4. [Input Validation](#input-validation)
5. [Error Handling](#error-handling)
6. [Data Protection](#data-protection)
7. [Security Headers](#security-headers)
8. [Best Practices for Developers](#best-practices-for-developers)

---

## CSRF Protection

**Cross-Site Request Forgery (CSRF)** Protection prevents attackers from making unauthorized requests on behalf of users.

### Implementation

- **Token Generation**: CSRF tokens are generated on the frontend using `crypto.getRandomValues()` to create 32-byte random values (64-character hex strings).
- **Token Storage**: Tokens are stored in `sessionStorage` and lost when the tab is closed for security.
- **Token Validation**: Tokens are validated on the backend before processing any state-changing requests.

### Frontend (React)

The `useCsrfToken` hook manages CSRF token generation and inclusion:

```typescript
const { getToken, getHeaders, isReady } = useCsrfToken();

// Include token in request body and headers
const response = await supabase.functions.invoke('send-contact-email', {
  body: { ...formData, _csrf: getToken() },
  headers: getHeaders() // Includes X-CSRF-Token header
});
```

### Backend (Edge Functions)

All form submission endpoints validate CSRF tokens:

```typescript
const headerCsrfToken = req.headers.get("X-CSRF-Token");
if (!isValidCsrfToken(_csrf, headerCsrfToken)) {
  return createErrorResponse("Requisição inválida...", 403, getCorsHeaders());
}
```

**Files with CSRF Protection:**
- `src/components/Contact.tsx` - Contact form submissions
- `src/pages/TrabalheConosco.tsx` - Career submission form
- `supabase/functions/send-contact-email/index.ts` - Backend validation
- `supabase/functions/send-career-email/index.ts` - Backend validation

---

## XSS Prevention

**Cross-Site Scripting (XSS)** attacks inject malicious scripts into the application. We prevent this through multiple layers:

### 1. Safe HTML Escaping

All user-provided data is escaped before rendering in HTML:

```typescript
export function escapeHtml(text: string): string {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
```

**Applied in:**
- Email templates (`send-contact-email`, `send-career-email`)
- UI rendering in React components

### 2. No Dynamic HTML Injection

**REMOVED:** All instances of `dangerouslySetInnerHTML` have been removed from the codebase.

**REPLACED WITH:** Safe DOM manipulation using `document.createElement`:

```typescript
const style = document.createElement('style');
style.textContent = cssRules; // textContent is safe
document.head.appendChild(style);
```

### 3. Content Security Policy (CSP) Headers

CSP headers restrict script sources and prevent inline script execution:

```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'wasm-unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com;
  img-src 'self' data: https:;
  connect-src 'self' https://api.openai.com https://api.resend.com https://api.supabase.co;
">
```

**Files affected:**
- `index.html` - CSP meta tags
- `src/components/ui/chart.tsx` - Safe CSS injection

---

## Rate Limiting

Rate limiting prevents abuse and DoS attacks on form submissions and file uploads.

### Upload Rate Limiting

**File:** `src/hooks/useImageUpload.ts`

- **10 uploads per hour** per browser
- **50 uploads per day** per browser
- Client-side tracking using `useRef` array
- Server-side validation in edge functions

### Submission Rate Limiting

**Files:** 
- `src/pages/TrabalheConosco.tsx` (Client-side)
- `supabase/functions/send-contact-email/index.ts` (Server-side)
- `supabase/functions/send-career-email/index.ts` (Server-side)

**Limits:**
- Contact form: **10 submissions per hour** per IP address
- Career submissions: **5 submissions per hour** per IP address

**Implementation:**
1. Client-side checks prevent immediate resubmission
2. Server-side validation enforces rate limits per IP
3. Database tracks attempts in `rate_limits` table
4. Retry-After header indicates when to retry

---

## Input Validation

All user inputs are validated on both frontend and backend.

### Frontend Validation

**Framework:** Zod schema validation

```typescript
const contactSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  message: z.string().min(1).max(5000),
  // ...
});
```

### Backend Validation

**Functions:** `isValidEmail()`, `isValidLength()` from shared utilities

- Email format validation using regex
- String length validation (min/max)
- Type checking for all required fields
- File type and size validation for uploads

**Applied in:**
- All edge function handlers
- File upload endpoints
- Form submission handlers

---

## Error Handling

**Security Principle:** Never expose sensitive information in error messages.

### Development vs. Production

**Development Mode** (when `DENO_ENV === 'development'`):
- Full error stack traces logged to console
- Detailed debugging information
- Validation error details shown

**Production Mode:**
- Generic error messages shown to users
- Only high-level error type logged
- No system internals exposed
- No SQL or API details revealed

### Example Error Handling

```typescript
export function logError(
  context: string,
  error: unknown,
  isDevelopment: boolean = false
) {
  if (isDevelopment) {
    console.error(`[${context}]`, error); // Full details
  } else {
    console.error(`[${context}] Operation failed`, {
      timestamp: new Date().toISOString(),
      context, // No details
    });
  }
}
```

**Files with protected logging:**
- `supabase/functions/send-contact-email/index.ts`
- `supabase/functions/send-career-email/index.ts`
- `supabase/functions/translate-content/index.ts`
- `src/lib/analytics.ts`
- `src/pages/admin/ResetPassword.tsx`
- `src/pages/NotFound.tsx`

---

## Data Protection

### Database Security

**Row Level Security (RLS):**
- All sensitive tables have RLS policies enabled
- Admin-only endpoints verify user role via `has_role('admin')`
- User data is isolated by authentication context

### File Storage

**Supabase Storage:**
- Resume uploads stored in `curriculos` bucket
- Images stored in `site-images` bucket
- Files have random names to prevent enumeration
- Signed URLs for download with 7-day expiration

### Credential Management

**Environment Variables:**
- `RESEND_API_KEY` - Email service authentication
- `SUPABASE_URL` - Database URL
- `SUPABASE_SERVICE_ROLE_KEY` - Service role authentication
- `OPENAI_API_KEY` - Translation service
- Never committed to version control

### API Integration

**Resend Email Service:**
- TLS encryption for all requests
- API key stored in secure environment variables
- Generic error responses to clients

**OpenAI Translation:**
- API calls use secure HTTPS
- Credentials managed via environment

---

## Security Headers

All responses include appropriate security headers:

```
X-Content-Type-Options: nosniff          # Prevent MIME sniffing
X-Frame-Options: SAMEORIGIN              # Prevent clickjacking
Referrer-Policy: strict-origin-when-cross-origin
Access-Control-Allow-Origin: *           # CORS (when needed)
```

### Content-Security-Policy

Implemented via meta tag in `index.html` to:
- Restrict script sources
- Prevent inline script execution (except Tailwind CSS)
- Allow only trusted external resources
- Protect against XSS attacks

---

## Best Practices for Developers

### When Adding New Features

1. **Input Validation**
   - Always validate user input on frontend AND backend
   - Use Zod schemas for structured data
   - Check string lengths, email formats, file types

2. **CSRF Protection**
   - Include CSRF token in all form submissions
   - Validate token on backend before processing

3. **Error Handling**
   - Never expose system details in error messages
   - Log detailed errors only in development
   - Use generic messages for users

4. **XSS Prevention**
   - Never use `dangerouslySetInnerHTML`
   - Always escape user-provided content
   - Use `textContent` instead of `innerHTML`

5. **Rate Limiting**
   - Implement server-side rate limiting for forms
   - Track attempts per IP address
   - Return Retry-After header on rate limit

6. **Sensitive Data**
   - Never log passwords or tokens
   - Don't expose API keys in frontend code
   - Protect personally identifiable information (PII)
   - Use environment variables for secrets

### Code Review Checklist

- [ ] All user inputs validated on frontend and backend
- [ ] CSRF tokens included in POST requests
- [ ] No `dangerouslySetInnerHTML` usage
- [ ] Error messages are generic in production
- [ ] Rate limiting enforced on state-changing operations
- [ ] Sensitive data protected in logs
- [ ] API keys in environment variables
- [ ] SQL injection impossible (using Supabase ORM)

### Testing Security

1. **Manual Testing**
   - Test with invalid CSRF tokens
   - Test with oversized inputs
   - Test rate limiting by submitting multiple times
   - Test with XSS payloads in forms

2. **Automated Testing**
   - Unit tests for validation functions
   - Integration tests for error handling
   - Security tests using tools like OWASP ZAP

---

## Incident Response

### Reporting Security Issues

If you discover a security vulnerability:

1. **Do not** create a public GitHub issue
2. Email security details to the maintainers
3. Provide:
   - Vulnerability description
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if available)

---

## References

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)
- [OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)
- [Supabase Security Documentation](https://supabase.com/docs/guides/self-hosting/security)

---

**Last Updated:** January 2025  
**Maintained By:** Development Team
