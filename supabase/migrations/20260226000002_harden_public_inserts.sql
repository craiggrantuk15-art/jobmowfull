-- 20260226000002_harden_public_inserts.sql

-- Harden Support Tickets public insert to prevent DoS/spam and enforce schema
DROP POLICY IF EXISTS "Anyone can submit support tickets" ON public.support_tickets;
CREATE POLICY "Anyone can submit support tickets" ON public.support_tickets
  FOR INSERT WITH CHECK (
    first_name IS NOT NULL AND length(first_name) < 100 AND
    last_name IS NOT NULL AND length(last_name) < 100 AND
    email IS NOT NULL AND email LIKE '%@%.%' AND length(email) < 255 AND
    message IS NOT NULL AND length(message) > 0 AND length(message) < 5000 AND
    status = 'new'
  );

-- Restore and harden Leads public insert to prevent DoS/spam and enforce schema
DROP POLICY IF EXISTS "Allow public insert to leads" ON public.leads;
CREATE POLICY "Allow public insert to leads" ON public.leads
  FOR INSERT WITH CHECK (
    type IN ('lead_magnet', 'founders_waitlist') AND
    name IS NOT NULL AND length(name) < 255 AND
    email IS NOT NULL AND email LIKE '%@%.%' AND length(email) < 255
  );
