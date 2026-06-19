
## 2025-06-19 - Safe CORS Fallback Patterns
**Vulnerability:** Overly permissive CORS configuration (`*`) in Supabase edge functions, allowing unauthorized cross-origin requests.
**Learning:** Edge functions like `create-portal-session` and `create-checkout-session` used a static wildcard `*` for CORS, posing a risk. When moving to dynamic origins via environment variables (like `ALLOWED_ORIGINS`), it's crucial to implement a safe fallback to `*` if the variable isn't configured, otherwise, all existing deployments break.
**Prevention:** Use a `getCorsHeaders` utility function that explicitly checks for the `ALLOWED_ORIGINS` variable. Apply `.map(s => s.trim())` when parsing it from a comma-separated list to prevent subtle whitespace mismatch bugs. Always provide a fallback to the first allowed origin or `*` if not set.
