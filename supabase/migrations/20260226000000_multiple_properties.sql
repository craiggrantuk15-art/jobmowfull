-- 20260226000000_multiple_properties.sql
-- 1. Create properties table
CREATE TABLE IF NOT EXISTS public.properties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE CASCADE,
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    address TEXT NOT NULL,
    postcode TEXT,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    lawn_size TEXT,
    property_type TEXT,
    lawn_area DOUBLE PRECISION,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Add property_id to jobs table
ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS property_id UUID REFERENCES public.properties(id) ON DELETE SET NULL;

-- 3. Enable RLS
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;

-- 4. Create RLS policies for properties (Access restricted to organization members)
DROP POLICY IF EXISTS "Properties are viewable by organization members" ON public.properties;
CREATE POLICY "Properties are viewable by organization members" ON public.properties
  FOR SELECT USING (organization_id IN (SELECT organization_id FROM public.organization_members WHERE user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "Properties can be inserted by organization members" ON public.properties;
CREATE POLICY "Properties can be inserted by organization members" ON public.properties
  FOR INSERT WITH CHECK (organization_id IN (SELECT organization_id FROM public.organization_members WHERE user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "Properties can be updated by organization members" ON public.properties;
CREATE POLICY "Properties can be updated by organization members" ON public.properties
  FOR UPDATE USING (organization_id IN (SELECT organization_id FROM public.organization_members WHERE user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "Properties can be deleted by organization members" ON public.properties;
CREATE POLICY "Properties can be deleted by organization members" ON public.properties
  FOR DELETE USING (organization_id IN (SELECT organization_id FROM public.organization_members WHERE user_id = (SELECT auth.uid())));

-- 5. Data Migration: Populate properties from existing customer addresses
INSERT INTO public.properties (customer_id, organization_id, address, postcode, latitude, longitude)
SELECT DISTINCT id, organization_id, address, postcode, latitude, longitude
FROM public.customers
ON CONFLICT (id) DO NOTHING;

-- 6. Link existing jobs to the newly created properties
UPDATE public.jobs j
SET property_id = p.id
FROM public.properties p
WHERE j.customer_id = p.customer_id 
  AND j.address = p.address;

-- 7. Add indexes for performance
CREATE INDEX IF NOT EXISTS properties_customer_id_idx ON public.properties (customer_id);
CREATE INDEX IF NOT EXISTS properties_organization_id_idx ON public.properties (organization_id);
CREATE INDEX IF NOT EXISTS jobs_property_id_idx ON public.jobs (property_id);
