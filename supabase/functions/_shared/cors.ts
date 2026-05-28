// 🛡️ Sentinel Security Enhancement:
// Replaced overly permissive wildcard CORS ('*') with dynamic Origin validation.
// This prevents arbitrary sites from accessing these sensitive endpoints.
// We dynamically check against ALLOWED_ORIGINS to allow authorized domains and localhost.
export function getCorsHeaders(req: Request) {
    const origin = req.headers.get('Origin') || '';
    const allowedOriginsStr = Deno.env.get('ALLOWED_ORIGINS');

    // Fallback for seamless deployment transition: if ALLOWED_ORIGINS is not set, allow all origins
    if (!allowedOriginsStr) {
        return {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        };
    }

    const allowedOrigins = allowedOriginsStr.split(',').map((o) => o.trim());

    const isLocalhost = origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:');
    const isAllowed = allowedOrigins.includes(origin) || isLocalhost;

    const headers: Record<string, string> = {
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Vary': 'Origin',
    };

    if (isAllowed) {
        headers['Access-Control-Allow-Origin'] = origin;
    }

    return headers;
}
