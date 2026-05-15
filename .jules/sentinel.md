## 2024-05-15 - Removed Insecure Hardcoded Configuration Fallbacks

**Vulnerability:** The application was using hardcoded fallback values for sensitive environment configurations (`VITE_SUPER_ADMIN_EMAILS || 'craig@jobmow.com'` and `VITE_STRIPE_PRO_PRICE_ID || 'price_123'`). This could allow unauthorized privilege escalation or broken checkout flows in production if the environment variables were inadvertently left undefined.
**Learning:** Hardcoding fallbacks for local development convenience creates significant risks in production. Environment variables for sensitive configuration must be treated as strictly required.
**Prevention:** Always fail securely (e.g., throwing an error or defaulting to an empty array) when critical environment variables are missing. Do not use `|| 'fallback_value'` for API keys, price IDs, or admin identifiers.
