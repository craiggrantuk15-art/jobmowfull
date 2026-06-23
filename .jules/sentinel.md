## 2024-05-18 - Predictable UUID generation via Math.random
**Vulnerability:** Found `generateUUID` using `Math.random` as the only fallback, which produces highly predictable UUIDs.
**Learning:** Older browsers or certain Javascript environments may lack `crypto.randomUUID`, causing developers to fall back to mathematically predictable functions.
**Prevention:** Always use `crypto.getRandomValues()` when `crypto.randomUUID` is unavailable, to ensure cryptographically secure pseudo-random number generation before falling back further.
