import { NextRequest } from 'next/server';

import { respond, handleError } from '@/lib/api/response';
import { AppError, ok } from '@/lib/api/result';
import { checkLimiter } from '@/lib/check-limiter';
import { redisClient } from '@/lib/redis/redis-client';

export async function GET(req: NextRequest) {
    try {
        const { success } = await checkLimiter('places');

        if (!success) {
            throw new AppError(
                'RATE_LIMITED',
                'Too many request. Try again later',
            );
        }

        const p = req.nextUrl.searchParams;

        const categories = p.get('categories');
        const lat = Number(p.get('lat'));
        const lng = Number(p.get('lng'));
        const radius = Number(p.get('radius'));
        const address_id = p.get('address_id');

        const cached = await redisClient.get(`places-${address_id}`);
        if (cached !== null) return respond(ok(cached));

        if (!categories || ![lat, lng, radius].every(Number.isFinite)) {
            throw new AppError('BAD_REQUEST', 'Invalid point');
        }

        const apiKey = process.env.GEOAPIFY_KEY;
        if (!apiKey) {
            throw new AppError('INTERNAL_ERROR', 'Routing is not configured');
        }

        const url = new URL('https://api.geoapify.com/v2/places');
        url.searchParams.set('categories', categories);
        url.searchParams.set(
            'filter',
            `circle:${lng},${lat},${Math.min(radius, 5000)}`,
        );
        url.searchParams.set('bias', `proximity:${lng},${lat}`);
        url.searchParams.set('limit', '20');
        url.searchParams.set('apiKey', apiKey);

        const res = await fetch(url, {
            next: { revalidate: 3600 },
            signal: AbortSignal.timeout(5000),
        });

        if (!res.ok) {
            console.error(
                'Geoapify routing error',
                res.status,
                await res.text(),
            );
            throw new AppError('INTERNAL_ERROR', 'Routing failed');
        }

        const data = await res.json();

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const places = data.features?.map((f: any) => {
            const raw = f.properties.datasource?.raw ?? {};
            return {
                name: f.properties.name,
                distanceM: f.properties.distance,
                operator: raw['operator:type'] ?? null,
                grades: raw.grades ?? null,
                isced: raw['isced:level'] ?? null,
            };
        });

        await redisClient.set(`places-${address_id}`, places, { ex: 2592000 });

        return respond(ok(places));
    } catch (error) {
        return respond(handleError(error));
    }
}
