-- Harden public-insert RLS policies for support_tickets and leads
-- This replaces WITH CHECK (true) and missing policies with strict data validation
-- to prevent DoS, spam, and arbitrary data injection on publicly accessible endpoints.

-- 1. Support Tickets Hardening
DROP POLICY IF EXISTS "Anyone can submit support tickets" ON public.support_tickets;

CREATE POLICY "Anyone can submit support tickets"
  ON public.support_tickets
  FOR INSERT
  WITH CHECK (
    status = 'new' AND
    email ~ '^[A-Za-z0-9._%-]+@[A-Za-z0-9.-]+[.][A-Za-z]+$' AND
    length(message) > 0 AND length(message) <= 5000 AND
    length(subject) > 0 AND length(subject) <= 255 AND
    length(first_name) > 0 AND length(first_name) <= 100 AND
    length(last_name) > 0 AND length(last_name) <= 100
  );

-- 2. Leads Hardening (Re-adding the policy that was dropped in the performance migration, but secure)
DROP POLICY IF EXISTS "Allow public insert to leads" ON public.leads;

CREATE POLICY "Allow public insert to leads"
  ON public.leads
  FOR INSERT
  WITH CHECK (
    type IN ('lead_magnet', 'founders_waitlist') AND
    email ~ '^[A-Za-z0-9._%-]+@[A-Za-z0-9.-]+[.][A-Za-z]+$' AND
    length(name) > 0 AND length(name) <= 255 AND
    (business_name IS NULL OR length(business_name) <= 255) AND
    (crew_size IS NULL OR length(crew_size) <= 50)
  );
