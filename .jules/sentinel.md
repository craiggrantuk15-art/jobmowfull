## 2025-05-05 - Insecure Math.random() UUID Fallback
**Vulnerability:** Weak PRNG used for UUID generation fallback in `utils.ts` when `crypto.randomUUID` is unavailable.
**Learning:** Legacy UUID polyfills often rely on `Math.random()`, which is predictable and poses security risks if these IDs are used for session tokens or sensitive object references.
**Prevention:** Always use `crypto.getRandomValues()` as the primary fallback when `randomUUID()` is missing to ensure cryptographically secure pseudo-randomness in browser environments.
