import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@12.0.0?target=deno'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') as string, {
    apiVersion: '2022-11-15',
    httpClient: Stripe.createFetchHttpClient(),
})

// Security Enhancement: Dynamic CORS validation
// Prevents CSRF and unauthorized cross-origin requests while providing a fallback
// for safe deployment transitions if ALLOWED_ORIGINS is missing.
const getCorsHeaders = (req: Request) => {
    const origin = req.headers.get('Origin');
    const allowedOriginsEnv = Deno.env.get('ALLOWED_ORIGINS');
    const headers: Record<string, string> = {
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    };

    if (allowedOriginsEnv) {
        const allowedOrigins = allowedOriginsEnv.split(',').map((s) => s.trim());
        if (origin && allowedOrigins.includes(origin)) {
            headers['Access-Control-Allow-Origin'] = origin;
        } // Deliberately omit if no match, failing securely
    } else {
        // Fallback for safety
        headers['Access-Control-Allow-Origin'] = '*';
    }
    return headers;
};

serve(async (req) => {
    const corsHeaders = getCorsHeaders(req);
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        const supabaseClient = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_ANON_KEY') ?? '',
            { global: { headers: { Authorization: req.headers.get('Authorization')! } } }
        )

        const { data: { user } } = await supabaseClient.auth.getUser()

        if (!user) throw new Error('Not authenticated')

        const { returnUrl, organizationId } = await req.json()

        const { data: member } = await supabaseClient
            .from('organization_members')
            .select('role')
            .eq('organization_id', organizationId)
            .eq('user_id', user.id)
            .single()

        if (!member) throw new Error('Not a member of organization')

        const { data: org } = await supabaseClient
            .from('organizations')
            .select('billing_customer_id')
            .eq('id', organizationId)
            .single()

        if (!org || !org.billing_customer_id) {
            throw new Error('No active subscription found')
        }

        const session = await stripe.billingPortal.sessions.create({
            customer: org.billing_customer_id,
            return_url: returnUrl,
        })

        return new Response(JSON.stringify({ url: session.url }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 200,
        })
    } catch (error: any) {
        return new Response(JSON.stringify({ error: error.message }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 400,
        })
    }
})
