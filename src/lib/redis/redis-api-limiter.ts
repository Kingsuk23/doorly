import { Ratelimit } from '@upstash/ratelimit';
import { redisClient } from './redis-client';

export const ratelimiter = {
    featureListings: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(10, '1 m'),
        prefix: 'rl:feature',
    }),

    topCities: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(10, '1 m'),
        prefix: 'rl:top_cities',
    }),
};

export type LimiterKey = keyof typeof ratelimiter;
