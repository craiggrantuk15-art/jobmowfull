-- Replace insecure support_tickets policy with validated input policy
DROP POLICY IF EXISTS "Anyone can submit support tickets" ON public.support_tickets;

CREATE POLICY "Anyone can submit support tickets" ON public.support_tickets
  FOR INSERT WITH CHECK (
    email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
    AND status = 'new'
    AND (first_name IS NULL OR length(first_name) <= 100)
    AND (last_name IS NULL OR length(last_name) <= 100)
    AND (subject IS NULL OR length(subject) <= 200)
    AND (message IS NULL OR length(message) <= 5000)
  );
