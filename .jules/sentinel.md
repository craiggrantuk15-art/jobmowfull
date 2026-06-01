## 2025-02-28 - Restrict Wildcard CORS in Edge Functions
**Vulnerability:** Edge functions (`create-checkout-session` and `create-portal-session`) were configured with `Access-Control-Allow-Origin: *`. This allows any external website to make cross-origin requests to these endpoints.
**Learning:** Wildcard CORS in authenticated endpoints bypasses cross-origin request restrictions, which could be abused.
**Prevention:** Always implement dynamic CORS checking based on the request's `Origin` header against an explicitly allowed list of origins (e.g., via `ALLOWED_ORIGINS` environment variable) instead of using a wildcard `*`.
