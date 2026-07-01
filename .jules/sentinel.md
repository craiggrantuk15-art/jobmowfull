## 2024-05-18 - Restrict CORS in Edge Functions
**Vulnerability:** The `create-portal-session` and `create-checkout-session` edge functions were configured with overly permissive wildcard CORS headers (`Access-Control-Allow-Origin: *`).
**Learning:** This allows any malicious website to send authenticated cross-origin requests on behalf of a user to initiate billing portal sessions or checkout sessions if they trick the user into visiting their site.
**Prevention:** Replace static wildcard CORS headers with dynamic origin validation, reading from an environment variable (e.g., `ALLOWED_ORIGINS`). Include a safe fallback to `*` only if the environment variable is unconfigured to prevent regressions in existing deployments while securely locking down properly configured environments.
