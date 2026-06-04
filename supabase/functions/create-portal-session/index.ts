import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@12.0.0?target=deno'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') as string, {
    apiVersion: '2022-11-15',
    httpClient: Stripe.createFetchHttpClient(),
})

// 🛡️ Sentinel Optimization: Dynamic CORS Origin Validation
// Validates Origin against ALLOWED_ORIGINS to prevent permissive cross-origin requests.
const getCorsHeaders = (req: Request) => {
    const allowedOriginsStr = Deno.env.get('ALLOWED_ORIGINS');
    const requestOrigin = req.headers.get('origin');

    // Fallback to '*' to prevent breaking changes if ALLOWED_ORIGINS is not set
    let originToAllow = '*';

    if (allowedOriginsStr && requestOrigin) {
        const allowedOrigins = allowedOriginsStr.split(',').map((o: string) => o.trim());
        if (allowedOrigins.includes(requestOrigin)) {
            originToAllow = requestOrigin;
        } else {
            // Omit Access-Control-Allow-Origin to fail securely instead of returning 'null'
            return {
                'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
            } as Record<string, string>;
        }
    }

    return {
        'Access-Control-Allow-Origin': originToAllow,
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    } as Record<string, string>;
};

serve(async (req) => {
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: getCorsHeaders(req) })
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
            headers: { ...getCorsHeaders(req), 'Content-Type': 'application/json' },
            status: 200,
        })
    } catch (error: any) {
        return new Response(JSON.stringify({ error: error.message }), {
            headers: { ...getCorsHeaders(req), 'Content-Type': 'application/json' },
            status: 400,
        })
    }
})
