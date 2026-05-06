## 2026-05-06 - Secure Random UUID Generation
**Vulnerability:** Weak pseudo-random number generation using `Math.random()` as a fallback for UUID generation.
**Learning:** Legacy fallbacks often resort to predictable random number generators like `Math.random()`. Also, calling `crypto.getRandomValues(new Uint8Array(1))` repeatedly in a loop is highly inefficient.
**Prevention:** Use `typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function'` to check for secure randomness APIs, and pre-allocate byte arrays (e.g., `new Uint8Array(31)`) before generating multiple random values to optimize performance.
