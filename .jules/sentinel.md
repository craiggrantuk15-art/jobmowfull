
## 2024-05-28 - Removed Hardcoded Configuration Fallbacks
**Vulnerability:** A hardcoded Super Admin email fallback (`craig@jobmow.com`) in `constants.ts` and a fallback Stripe Price ID (`price_123`) in `pages/Settings.tsx` were discovered.
**Learning:** Using hardcoded fallback values for sensitive roles and environment configurations creates a secure default failure mode where unauthorized default users could gain excessive privileges or application workflows rely on invalid testing IDs in production.
**Prevention:** Sensitive configurations must be driven exclusively by environment variables without generic fallbacks. Failing securely (returning empty arrays, or throwing specific missing configuration errors) should be favored over hardcoding default values.
