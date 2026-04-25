DROP POLICY IF EXISTS "Anyone can submit support tickets" ON public.support_tickets;
CREATE POLICY "Anyone can submit support tickets" ON public.support_tickets
  FOR INSERT WITH CHECK (
    length(coalesce(first_name, '')) < 100 AND
    length(coalesce(last_name, '')) < 100 AND
    email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+[.][A-Za-z]+$' AND
    status = 'new'
  );
