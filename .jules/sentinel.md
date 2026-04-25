## 2024-05-24 - DoS Risk in public support_tickets insertion
**Vulnerability:** Support tickets can be submitted publicly with `FOR INSERT WITH CHECK (true)` allowing unlimited insertion.
**Learning:** Supabase RLS policies for public-insert tables should be hardened with data validation instead of simply `true`.
**Prevention:** Add check constraints to table or harden the RLS policy.
