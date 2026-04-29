-- Drop the overly permissive policy
DROP POLICY IF EXISTS "Anyone can submit support tickets" ON public.support_tickets;

-- Recreate with strict data validation to prevent DoS and spam
CREATE POLICY "Anyone can submit support tickets" ON public.support_tickets
  FOR INSERT WITH CHECK (
    first_name IS NOT NULL AND length(first_name) > 0 AND length(first_name) <= 255 AND
    last_name IS NOT NULL AND length(last_name) > 0 AND length(last_name) <= 255 AND
    email IS NOT NULL AND email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$' AND length(email) <= 255 AND
    subject IS NOT NULL AND length(subject) > 0 AND length(subject) <= 255 AND
    message IS NOT NULL AND length(message) > 0 AND length(message) <= 5000 AND
    status = 'new'
  );
