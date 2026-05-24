export const getCorsHeaders = (req: Request) => {
    const origin = req.headers.get('Origin');
    const allowedOriginsRaw = Deno.env.get('ALLOWED_ORIGINS') || '';
    const allowedOrigins = allowedOriginsRaw.split(',').map(o => o.trim()).filter(o => o);

    // Allow localhost for local development, plus any explicit origins from env
    const isLocalhost = origin && (origin.startsWith('http://localhost:') || origin === 'http://localhost' || origin.startsWith('http://127.0.0.1:'));

    let allowedOrigin = '';
    if (origin && (isLocalhost || allowedOrigins.includes(origin))) {
        allowedOrigin = origin;
    }

    const headers: Record<string, string> = {
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Vary': 'Origin'
    };

    if (allowedOrigin) {
        headers['Access-Control-Allow-Origin'] = allowedOrigin;
    }

    return headers;
}
