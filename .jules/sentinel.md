## 2024-05-16 - CORS Null Origin Bypass
**Vulnerability:** Explicitly returning the string 'null' for the Access-Control-Allow-Origin header when rejecting a cross-origin request.
**Learning:** This is a well-known bypass. Sandboxed iframes send an 'Origin: null' header. If the server explicitly allows 'null', the iframe can bypass CORS restrictions.
**Prevention:** When rejecting an origin in a dynamic CORS setup, conditionally omit the Access-Control-Allow-Origin header entirely rather than returning a literal 'null' string.
