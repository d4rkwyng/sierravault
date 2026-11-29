// Non-CSP security response headers: the single source of truth shared by
// write-headers.mjs (static assets, via the generated _headers file) and
// src/worker.js (responses the Worker builds itself, i.e. the legacy-URL 301,
// which bypass _headers). The CSP is page-specific and lives in write-headers.mjs.
export const SECURITY_HEADERS = Object.freeze({
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
})
