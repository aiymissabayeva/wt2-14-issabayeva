const cache = new Map();
const CACHE_TTL = 10 * 60 * 1000;

function createError(status, message) {
    const error = new Error(message);
    error.status = status;
    return error;
}

async function getDrugInfo(q) {
    if (typeof q !== 'string' ||
        !/^[a-zA-Z0-9 -]{2,100}$/.test(q.trim())) {
        throw createError(400, 'Invalid medicine name.');
    }

    const name = q.trim().toLowerCase();

    const cached = cache.get(name);

    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
        console.log('openFDA: cache hit');
        return cached.data;
    }

    try {
        const url = new URL(process.env.OPENFDA_BASE_URL);

        url.searchParams.set(
            'search',
            `openfda.generic_name:"${name}"`
        );

        url.searchParams.set('limit', '1');

        console.log('openFDA: external request');

        const response = await fetch(url, {
            signal: AbortSignal.timeout(5000)
        });

        if (response.status === 404) {
            throw createError(404, 'Medicine not found.');
        }

        if (!response.ok) {
            throw createError(502, 'External API error.');
        }

        const body = await response.json();

        if (!Array.isArray(body.results)) {
            throw createError(502, 'Invalid external response.');
        }

        if (body.results.length === 0) {
            throw createError(404, 'Medicine not found.');
        }

        const drug = body.results[0];
        const info = drug.openfda || {};

        const data = {
            genericName: info.generic_name?.[0] || name,
            brandName: info.brand_name?.[0] || null,
            manufacturer: info.manufacturer_name?.[0] || null,
            route: info.route || [],
            productType: info.product_type?.[0] || null,
            matchingLabels: body.meta?.results?.total ?? null,
            routeCount: (info.route || []).length,
            source: 'openFDA'
        };

        cache.set(name, {
            data,
            timestamp: Date.now()
        });

        return data;

    } catch (error) {
        if (error.name === 'TimeoutError' ||
            error.name === 'AbortError') {
            throw createError(504, 'External API timeout.');
        }

        if (error.status) {
            throw error;
        }

        throw createError(502, 'External API unavailable.');
    }
}

module.exports = { getDrugInfo };