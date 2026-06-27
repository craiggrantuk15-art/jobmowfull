## 2024-06-27 - [Fix API Key Exposure in Vite Config]
**Vulnerability:** GEMINI_API_KEY was exposed globally via the `define` configuration in `vite.config.ts`, mapping the `.env` file secret directly to `process.env`.
**Learning:** Never map sensitive environment variables to `process.env` inside Vite's `define` block, as this injects the plaintext secret directly into the frontend Javascript bundle for all to see. The correct way to expose necessary safe variables is through `import.meta.env.VITE_*`.
**Prevention:** Always rely on Vite's built-in `VITE_` prefix to securely inject safe public environment variables and ensure secret keys like API keys or Service Role tokens are restricted to the server-side logic only.
