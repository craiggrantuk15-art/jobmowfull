-- Create a strict public insert policy for leads
-- The previous "Allow public insert to leads" policy was dropped in 20260224000000_security_and_performance_hardening.sql

CREATE POLICY "Allow public insert to leads with validation" ON public.leads
  FOR INSERT TO public WITH CHECK (
    type IN ('lead_magnet', 'founders_waitlist') AND
    name IS NOT NULL AND length(name) > 0 AND length(name) <= 255 AND
    email IS NOT NULL AND email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$' AND length(email) <= 255 AND
    (business_name IS NULL OR length(business_name) <= 255) AND
    (crew_size IS NULL OR length(crew_size) <= 50)
  );
