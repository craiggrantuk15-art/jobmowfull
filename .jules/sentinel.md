## 2024-05-18 - Restrict CORS headers
**Vulnerability:** Supabase edge functions had overly permissive CORS headers (`Access-Control-Allow-Origin: *`), allowing any origin to invoke them.
**Learning:** Hardcoded wildcard CORS headers in Edge Functions override standard platform protections and could lead to unauthorized API access from malicious origins, even with authentication, increasing the risk of CSRF or token leakage.
**Prevention:** Implement dynamic CORS origin validation against a restricted list of allowed origins via environment variables, or restrict them appropriately to the expected frontend domains.
