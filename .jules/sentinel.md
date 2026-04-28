## 2024-04-28 - Supabase RLS Hardening
## 2024-04-28 - Missing validation on public-insert tables
**Vulnerability:** The public-facing `support_tickets` table allowed unauthenticated inserts using a naive `WITH CHECK (true)` policy. This allowed anyone to insert arbitrary data without length limits or format checks, creating a DoS (Denial of Service) and database exhaustion risk.
**Learning:** Supabase RLS policies for public inserts must include data validation directly in the policy to prevent abuse, as relying solely on frontend validation is insecure.
**Prevention:** Always use `char_length` checks, regex matching (e.g., for emails), and enum enforcement (e.g., `status = 'new'`) in RLS `WITH CHECK` clauses for tables with public insert access.
