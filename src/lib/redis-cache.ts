import { redisClient } from './redis/redis-client';

export async function redisCache<T>(
    key: string,
    ttl: number,
    fn: () => Promise<T>,
): Promise<T> {
    try {
        const cached = await redisClient.get<T>(key);
        if (cached !== null) return cached;
    } catch (e) {
        console.error('Cache read failed', e);
    }

    const data = await fn();

    if (data !== undefined) {
        try {
            await redisClient.set(key, data, { ex: ttl });
        } catch (e) {
            console.error('Cache write failed', e);
        }
    }

    return data;
}
