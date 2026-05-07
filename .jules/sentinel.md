## 2026-05-07 - Insecure Environment Variable Fallbacks
**Vulnerability:** Found hardcoded fallback values for sensitive configuration variables (`VITE_SUPER_ADMIN_EMAILS` and `VITE_STRIPE_PRO_PRICE_ID`) which could lead to unauthorized access or invalid payment routing in production.
**Learning:** Fallbacks were added for dev convenience but were not removed for production, meaning a missing environment variable would default to a specific developer's email getting super admin rights, and a dummy price ID being sent to Stripe.
**Prevention:** Always source sensitive configuration exclusively from the environment. Fail securely by throwing errors or defaulting to empty arrays if missing, but never hardcode fallback IDs or emails.
