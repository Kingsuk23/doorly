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

    getPropertyById: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(5, '1 m'),
        prefix: 'rl:get_property_by_id',
    }),

    addressAutoComplete: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(10, '1 m'),
        prefix: 'rl:address_auto_complete',
    }),

    routing: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(10, '1 m'),
        prefix: 'rl:routing',
    }),

    imageKit: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(20, '1 m'),
        prefix: 'rl:imagekit',
    }),

    places: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(10, '1 m'),
        prefix: 'rl:places',
    }),

    weather: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(20, '1 m'),
        prefix: 'rl:weather',
    }),

    tourBook: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(12, '1 m'),
        prefix: 'rl:bookTour',
    }),

    bookDelete: new Ratelimit({
        redis: redisClient,
        limiter: Ratelimit.slidingWindow(12, '1 m'),
        prefix: 'rl:bookTour',
    }),
};

export type LimiterKey = keyof typeof ratelimiter;
