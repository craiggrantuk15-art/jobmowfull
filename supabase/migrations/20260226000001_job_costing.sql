-- Job Costing Migration
CREATE TABLE IF NOT EXISTS public.job_costs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('Material', 'Labour', 'Expense')),
    description TEXT NOT NULL,
    amount NUMERIC NOT NULL DEFAULT 0,
    quantity NUMERIC DEFAULT 1,
    unit_cost NUMERIC DEFAULT 0,
    hours NUMERIC,
    rate NUMERIC,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.job_costs ENABLE ROW LEVEL SECURITY;

-- Consolidate RLS policies using organization_members lookup
DROP POLICY IF EXISTS "Job costs are viewable by organization members" ON public.job_costs;
CREATE POLICY "Job costs are viewable by organization members" ON public.job_costs
  FOR SELECT USING (organization_id IN (SELECT organization_id FROM public.organization_members WHERE user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "Job costs can be inserted by organization members" ON public.job_costs;
CREATE POLICY "Job costs can be inserted by organization members" ON public.job_costs
  FOR INSERT WITH CHECK (organization_id IN (SELECT organization_id FROM public.organization_members WHERE user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "Job costs can be updated by organization members" ON public.job_costs;
CREATE POLICY "Job costs can be updated by organization members" ON public.job_costs
  FOR UPDATE USING (organization_id IN (SELECT organization_id FROM public.organization_members WHERE user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "Job costs can be deleted by organization members" ON public.job_costs;
CREATE POLICY "Job costs can be deleted by organization members" ON public.job_costs
  FOR DELETE USING (organization_id IN (SELECT organization_id FROM public.organization_members WHERE user_id = (SELECT auth.uid())));

-- Indexes
CREATE INDEX IF NOT EXISTS job_costs_job_id_idx ON public.job_costs (job_id);
CREATE INDEX IF NOT EXISTS job_costs_organization_id_idx ON public.job_costs (organization_id);
