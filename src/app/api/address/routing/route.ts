import { NextRequest } from 'next/server';

import { respond, handleError } from '@/lib/api/response';
import { AppError, ok } from '@/lib/api/result';
import { checkLimiter } from '@/lib/check-limiter';

const MODES = {
    car: 'drive',
    train: 'transit',
    bike: 'bicycle',
    walk: 'walk',
} as const;

export async function GET(req: NextRequest) {
    try {
        const { success } = await checkLimiter('routing');

        if (!success) {
            throw new AppError(
                'RATE_LIMITED',
                'Too many request. Try again later',
            );
        }

        const p = req.nextUrl.searchParams;

        const modeKey = p.get('mode') as keyof typeof MODES | null;
        const fromLat = Number(p.get('from_lat'));
        const fromLng = Number(p.get('from_lng'));
        const toLat = Number(p.get('to_lat'));
        const toLng = Number(p.get('to_lng'));

        if (
            !modeKey ||
            !(modeKey in MODES) ||
            ![fromLat, fromLng, toLat, toLng].every(Number.isFinite)
        ) {
            throw new AppError('BAD_REQUEST', 'Invalid point');
        }

        const apiKey = process.env.GEOAPIFY_KEY;
        if (!apiKey) {
            throw new AppError('INTERNAL_ERROR', 'Routing is not configured');
        }

        const url = new URL('https://api.geoapify.com/v1/routing');
        url.searchParams.set(
            'waypoints',
            `${fromLat},${fromLng}|${toLat},${toLng}`,
        );
        url.searchParams.set('mode', MODES[modeKey]);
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
        const props = data.features?.[0]?.properties;

        return respond(
            ok(props ? { distanceM: props.distance, timeS: props.time } : null),
        );
    } catch (error) {
        return respond(handleError(error));
    }
}
