## 2025-02-21 - Fix overly permissive wildcard CORS in Edge Functions
**Vulnerability:** The Edge Functions for Stripe integrations (`create-checkout-session` and `create-portal-session`) were using a static wildcard `Access-Control-Allow-Origin: *` in their CORS configuration, which is overly permissive and allows any origin to interact with the endpoints.
**Learning:** Returning a wildcard origin is an anti-pattern when endpoints are expected to only be accessed by the application's trusted clients.
**Prevention:** Always use dynamic origin validation against a whitelist (e.g., `ALLOWED_ORIGINS` environment variable) and include the `Vary: Origin` header to ensure proper browser caching and secure origin isolation.
