## 2026-02-26 - Harden Public Insert RLS Policy
**Vulnerability:** The public insert policy on `support_tickets` used `WITH CHECK (true)`, allowing unauthenticated users to insert empty data, extremely large strings, or non-new statuses. This created a Denial-of-Service (DoS), spam, and data integrity risk.
**Learning:** Even when a table is designed to accept unauthenticated inserts, the RLS policy must validate the incoming data's shape and size directly in the database to prevent abuse that could bypass application-layer checks.
**Prevention:** Always harden public insert policies with data validation constraints (e.g., regex/LIKE matching, string length checks, exact field value enforcement) inside the `WITH CHECK` clause.
