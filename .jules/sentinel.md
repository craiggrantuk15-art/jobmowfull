## 2025-02-23 - Overly Permissive CORS Headers

**Vulnerability:** The `create-checkout-session` and `create-portal-session` edge functions were returning `Access-Control-Allow-Origin: *`. This allowed any origin to make cross-origin requests to these authenticated endpoints, potentially exposing user data or allowing unauthorized actions via malicious websites.
**Learning:** Hardcoded wildcard CORS headers are a common anti-pattern, often used for convenience during development but dangerous in production for sensitive endpoints.
**Prevention:** Implement a dynamic CORS header check using an environment variable (like `ALLOWED_ORIGINS`). Ensure to parse this securely (e.g., splitting by comma and trimming whitespace) and validate the incoming `Origin` header against the allowed list. When making the change, include a safe fallback to `*` if the variable is undefined to prevent accidental downtime during deployment transitions.
