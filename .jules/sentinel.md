## 2025-02-14 - Removed hardcoded environment variable from Vite config
**Vulnerability:** Vite define block was globally embedding the Gemini API key.
**Learning:** Using `define: { 'process.env.API_KEY': env.GEMINI_API_KEY }` in Vite exposes the secret to the entire client bundle, even places where it wasn't intended.
**Prevention:** Rely on Vite's default `import.meta.env` system for public variables and avoid mapping server-side secrets to global client side environments.
