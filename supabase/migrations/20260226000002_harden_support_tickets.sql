-- Security Hardening: Support Tickets
-- Prevent spam and DoS attacks by enforcing input validation on public inserts.

DROP POLICY IF EXISTS "Anyone can submit support tickets" ON public.support_tickets;

CREATE POLICY "Anyone can submit support tickets" ON public.support_tickets
  FOR INSERT WITH CHECK (
    -- Enforce max lengths to prevent DoS via large payloads
    char_length(COALESCE(first_name, '')) <= 100 AND
    char_length(COALESCE(last_name, '')) <= 100 AND
    char_length(COALESCE(email, '')) <= 255 AND
    char_length(COALESCE(subject, '')) <= 255 AND
    char_length(COALESCE(message, '')) <= 5000 AND

    -- Basic email validation
    email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$' AND

    -- Force status to be 'new' to prevent privilege escalation or state manipulation
    status = 'new'
  );
