## 2025-05-25 - Prevent Wildcard CORS in Edge Functions
**Vulnerability:** Edge Functions (`create-checkout-session`, `create-portal-session`) were configured with `Access-Control-Allow-Origin: *`.
**Learning:** This is a high-priority security risk (overly permissive CORS configuration), allowing any website to make authenticated cross-origin requests to these functions if they obtain user tokens, potentially leading to CSRF-like attacks.
**Prevention:** Use dynamic CORS validation. Check the `Origin` header against an allowed list (e.g., from an environment variable `ALLOWED_ORIGINS` and localhost). Conditionally add the `Access-Control-Allow-Origin` header only if the origin is allowed, and include `Vary: Origin` for proper caching.
