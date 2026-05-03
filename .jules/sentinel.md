
## 2026-05-03 - Public RLS Policy Validation
**Vulnerability:** Public tables (like support_tickets and leads) used overly permissive `WITH CHECK (true)` policies, or lacked public insert policies entirely while being exposed to unauthenticated endpoints.
**Learning:** Even though public tables require public access, using `WITH CHECK (true)` allows arbitrary data injection, DoS, and spam since no validation occurs at the database layer. Users can bypass frontend validation by calling the Supabase API directly.
**Prevention:** Always enforce strict data validation directly in the RLS `WITH CHECK` clause for public tables (e.g., email regex matching, string length limits, strict status/type enforcement) rather than relying solely on frontend validation.
