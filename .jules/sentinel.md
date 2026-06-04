## 2024-06-04 - Dynamic CORS Validation in Edge Functions
**Vulnerability:** Edge functions (`create-checkout-session`, `create-portal-session`) were using statically defined overly permissive wildcard CORS headers (`Access-Control-Allow-Origin: *`).
**Learning:** Permissive CORS headers can allow arbitrary origins to make authenticated requests if credentials/tokens are mishandled or via other attack vectors. The dynamic approach allows safer defaults.
**Prevention:** Always validate the `Origin` header dynamically against a configured environment variable list before allowing cross-origin requests, falling back to a safe default.
