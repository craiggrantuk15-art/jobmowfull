## 2026-02-26 - [Harden public insert policies for leads and support tickets]
**Vulnerability:** Public insert policies on `leads` and `support_tickets` lacked validation checks or used `WITH CHECK (true)`, making them susceptible to spam, malformed data, and DoS attacks.
**Learning:** By enforcing validation (type matching, string lengths, valid email regexes) directly within Supabase RLS `CHECK` policies, we can stop bad data at the database layer without relying strictly on frontend validation.
**Prevention:** Always write `WITH CHECK (...)` policies for public inserts using rigorous data length and format validations, rather than accepting unbounded input.
