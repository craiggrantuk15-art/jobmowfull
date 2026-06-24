## 2024-06-24 - Secure UUID Fallback
**Vulnerability:** The UUID generation fallback in `utils.ts` relied entirely on the mathematically predictable `Math.random()`.
**Learning:** `crypto.randomUUID()` may not be available in all contexts (e.g. older environments or non-secure contexts). Directly defaulting to `Math.random()` ignores the commonly available and cryptographically secure `crypto.getRandomValues()`.
**Prevention:** Always implement an intermediate fallback using `crypto.getRandomValues()` before resorting to `Math.random()`, ensuring maximum cryptographic security is utilized wherever available.
