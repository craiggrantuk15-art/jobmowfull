## 2026-06-15 - Secure UUID Generation Fallback
**Vulnerability:** The `generateUUID` fallback in `utils.ts` used `Math.random()`, which is cryptographically weak and predictable.
**Learning:** `crypto.randomUUID` might not be available in all contexts, but `crypto.getRandomValues` is widely supported and secure. Relying directly on `Math.random()` as the primary fallback introduces security risks in token generation.
**Prevention:** Always prefer `crypto.getRandomValues` over `Math.random` for any pseudo-random needs, especially identifiers, keeping `Math.random` strictly as an absolute last resort.
