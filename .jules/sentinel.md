## 2025-02-27 - Security fixes on Supabase edge functions
**Vulnerability:** Supabase edge functions were using `Access-Control-Allow-Origin: *` making them vulnerable to arbitrary cross-origin requests.
**Learning:** The development framework defaults generated Edge Function scaffolding to wildcard CORS which needs manual review when moving to production. Using a dynamic check on `req.headers.get('Origin')` against an environment variable whitelist and setting `Vary: Origin` prevents unauthorized access.
**Prevention:** Avoid explicitly putting wildcard CORS configurations in templates, verify Edge function configurations when adding new ones, document CORS allowlists as part of deployment procedure via `ALLOWED_ORIGINS` in `.env`.
