
## 2024-05-27 - Hardcoded Environment Fallbacks
**Vulnerability:** Found hardcoded fallback values for sensitive configuration like `import.meta.env.VITE_SUPER_ADMIN_EMAILS || 'craig@jobmow.com'` and `import.meta.env.VITE_STRIPE_PRO_PRICE_ID || 'price_123'`.
**Learning:** Hardcoded fallbacks undermine environment-based configuration security. If environment variables are unexpectedly missing in production (e.g. CI/CD misconfiguration), the application silently falls back to these values. This could inadvertently grant super admin access to a hardcoded email or process payments with a test/wrong price ID.
**Prevention:** Sensitive configurations (emails, keys, price IDs) must be sourced exclusively from the environment without unsafe fallbacks. Fail securely by explicitly throwing an error (e.g., `if (!priceId) throw new Error(...)`) or gracefully degrading to safe defaults (e.g., `.filter(Boolean)` on an empty string for admin lists).
