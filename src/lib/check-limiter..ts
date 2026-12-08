import { headers } from 'next/headers';

import { LimiterKey, ratelimiter } from './redis/redis-api-limiter';

export const checkLimiter = async (key: LimiterKey, userId?: string) => {
    const header = await headers();

    const ip = header.get('x-forward-for')?.split('')[0].trim() ?? 'unkown';

    const identifier = userId ?? ip;

    const { success, reset } = await ratelimiter[key].limit(identifier);
    const retryAfter = Math.ceil((reset - Date.now()) / 1000);

    return { success, retryAfter };
};
