
## 2026-05-28 - Overly Permissive CORS Configuration
**Vulnerability:** Found wildcard `*` used for the `Access-Control-Allow-Origin` header in Supabase Edge Functions handling sensitive operations like Stripe checkout and portal sessions.
**Learning:** Returning `*` for authenticated or stateful API endpoints allows any origin to send requests, potentially facilitating CSRF or other cross-origin data exposure if credentials or cookies were to be involved, or bypassing origin-based restrictions.
**Prevention:** Always validate the `Origin` header dynamically against an explicit allowlist (like an `ALLOWED_ORIGINS` environment variable) and include the `Vary: Origin` header in responses to prevent cache poisoning.
