## 2024-05-18 - API Key Exposure in Vite Config
**Vulnerability:** The `vite.config.ts` file mapped `env.GEMINI_API_KEY` to `process.env.API_KEY` globally in its `define` block. This caused the API key to be embedded directly into the bundled client-side JavaScript, exposing a sensitive secret to any user.
**Learning:** Vite's `define` config replaces variables globally at build time. Mapping sensitive `.env` keys here is highly dangerous.
**Prevention:** Remove sensitive keys from `vite.config.ts`'s `define` block. In Vite, use the safe, built-in `import.meta.env.VITE_*` prefix for environment variables that are genuinely meant to be public, but never hardcode or inject secret API keys directly into the client-side bundle.
