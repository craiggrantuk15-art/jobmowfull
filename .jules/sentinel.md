## 2025-06-18 - Restrict Overly Permissive CORS Headers in Edge Functions
**Vulnerability:** Supabase Edge Functions (`create-checkout-session`, `create-portal-session`) used a static, overly permissive CORS configuration (`Access-Control-Allow-Origin: *`).
**Learning:** This exposes the endpoints to potential CSRF or cross-origin abuse if session tokens or authentication mechanisms rely on origin validation or if the API is intended for restricted clients. It existed as a quick default configuration during development.
**Prevention:** Implement a dynamic CORS validation function that checks `req.headers.get('Origin')` against an `ALLOWED_ORIGINS` environment variable, while gracefully falling back to `*` if unconfigured to prevent regressions in existing deployments.
