## 2025-03-08 - Dynamic CORS Headers

**Vulnerability:** Overly permissive CORS configurations (`Access-Control-Allow-Origin: '*'`) were found in Supabase edge functions handling Stripe sessions.

**Learning:** Static wildcard CORS headers in edge functions pose a security risk by allowing any origin to access the endpoint.

**Prevention:** Use dynamic CORS headers that validate the request's origin against an `ALLOWED_ORIGINS` environment variable. Implement a fallback mechanism to prevent breaking production environments during the transition.
