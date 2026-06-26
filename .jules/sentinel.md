## 2025-02-28 - Avoid Exposing Secrets via Vite Define
**Vulnerability:** The `VITE_GEMINI_API_KEY` environment variable was globally embedded into the bundled client-side JavaScript via `vite.config.ts`'s `define` block mapping to `process.env`.
**Learning:** Vite's `define` block performs direct string replacements during the build process, making sensitive keys hardcoded and publicly accessible to anyone inspecting the client bundle.
**Prevention:** Never map sensitive environment variables to `process.env` inside Vite's `define` config block. Rely on the safe `import.meta.env.VITE_*` prefix for intended frontend variables or better yet, keep sensitive calls entirely server-side.
