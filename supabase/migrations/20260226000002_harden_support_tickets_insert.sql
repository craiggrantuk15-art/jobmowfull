-- 20260226000002_harden_support_tickets_insert.sql
-- Harden the public insert policy for support_tickets to prevent DoS and spam

DROP POLICY IF EXISTS "Anyone can submit support tickets" ON public.support_tickets;

CREATE POLICY "Anyone can submit support tickets" ON public.support_tickets
  FOR INSERT WITH CHECK (
    -- Basic email validation
    email LIKE '%@%.%' AND
    length(email) <= 255 AND

    -- Status must be 'new' on insert
    status = 'new' AND

    -- First and last names must not be empty and within reasonable lengths
    length(first_name) > 0 AND length(first_name) <= 100 AND
    length(last_name) > 0 AND length(last_name) <= 100 AND

    -- Subject and message must not be empty and within reasonable lengths
    length(subject) > 0 AND length(subject) <= 200 AND
    length(message) > 0 AND length(message) <= 2000
  );
