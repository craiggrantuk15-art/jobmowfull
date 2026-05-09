## 2026-05-09 - Hardcoded Environment Variables Fallbacks
**Vulnerability:** Found hardcoded fallback values for sensitive environment variables (e.g., `VITE_STRIPE_PRO_PRICE_ID || 'price_123'` and `VITE_SUPER_ADMIN_EMAILS || 'craig@jobmow.com'`).
**Learning:** Developers sometimes use hardcoded fallbacks for local convenience, but this can inadvertently leak sensitive configuration or create an insecure default configuration in production if the environment variable isn't set.
**Prevention:** Always source sensitive configuration strictly from the environment. Fail securely by throwing errors for missing keys or defaulting to empty/safe structures (like an empty array).
