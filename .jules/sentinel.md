## 2025-02-24 - Dynamic CORS Validation
**Vulnerability:** Supabase Edge Functions for Stripe integrations (create-checkout-session, create-portal-session) used permissive wildcard CORS headers (`Access-Control-Allow-Origin: *`).
**Learning:** Hardcoded wildcard CORS headers on authenticated edge functions allow potentially untrusted origins to send authenticated cross-origin requests if an access token is intercepted or leaked.
**Prevention:** Implemented a dynamic `getCorsHeaders(req: Request)` function that securely validates the `Origin` header against an `ALLOWED_ORIGINS` Deno environment variable, falling back safely to avoid breaking unconfigured production deployments.
