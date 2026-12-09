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

    getListings: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(50, '1 m'),
        prefix: 'rl:get_listings',
    }),
};

export type LimiterKey = keyof typeof ratelimiter;
