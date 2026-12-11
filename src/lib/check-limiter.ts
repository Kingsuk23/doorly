import { headers } from 'next/headers';

import { LimiterKey, ratelimiter } from './redis/redis-api-limiter';
import { connection } from 'next/server';

export const checkLimiter = async (key: LimiterKey, userId?: string) => {
    await connection();

    const header = await headers();

    const ip = header.get('x-forward-for')?.split('')[0].trim() ?? 'unkown';

    const identifier = userId ?? ip;

    const { success } = await ratelimiter[key].limit(identifier);

    return { success };
};
