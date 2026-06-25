
## 2024-05-18 - Insecure Predictable UUID Generation Fallback
**Vulnerability:** The `generateUUID` function in `utils.ts` had a direct fallback to `Math.random()` if `crypto.randomUUID()` was missing. `Math.random()` does not produce cryptographically secure random numbers, potentially leading to predictable UUIDs.
**Learning:** Even utility functions that seem benign must consider cryptographic security when generating tokens/IDs that could be used for access control or unique identification, to ensure they cannot be guessed.
**Prevention:** Always prioritize `crypto.getRandomValues()` as a secure fallback over `Math.random()` when `crypto.randomUUID()` is not available.
