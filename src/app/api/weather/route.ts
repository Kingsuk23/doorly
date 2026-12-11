import { handleError, respond } from '@/lib/api/response';
import { AppError, ok } from '@/lib/api/result';
import { checkLimiter } from '@/lib/check-limiter';
import { redisClient } from '@/lib/redis/redis-client';
import { format, subDays, subYears } from 'date-fns';

export async function GET(req: Request) {
    try {
        const { success } = await checkLimiter('weather');

        if (!success) {
            throw new AppError(
                'RATE_LIMITED',
                'Too many request. Try again later',
            );
        }

        const { searchParams } = new URL(req.url);
        const lat = searchParams.get('lat');
        const lon = searchParams.get('lon');

        const address_id = searchParams.get('address_id');

        const cached = await redisClient.get(`weather-${address_id}`);
        if (cached !== null) return respond(ok(cached));

        const currentDate = subDays(new Date(), 5);
        const oneYearBack = subYears(currentDate, 1);

        if (!lat || !lon) {
            throw new AppError('BAD_REQUEST', 'Invalid point');
        }

        const url = new URL('https://archive-api.open-meteo.com/v1/archive');

        url.searchParams.set('latitude', String(lat));
        url.searchParams.set('longitude', String(lon));
        url.searchParams.set('start_date', format(oneYearBack, 'yyyy-MM-dd'));
        url.searchParams.set('end_date', format(currentDate, 'yyyy-MM-dd'));
        url.searchParams.set(
            'daily',
            'temperature_2m_mean,precipitation_sum,snowfall_sum,uv_index_max,relative_humidity_2m_mean',
        );
        url.searchParams.set('timezone', 'auto');

        const res = await fetch(url, {
            next: { revalidate: 60 * 60 * 24 },
            signal: AbortSignal.timeout(5000),
        });

        if (!res.ok) {
            console.log(res);
            throw new AppError('INTERNAL_ERROR', 'fetch failed');
        }

        const data = await res.json();

        const d = data.daily;
        const months: Record<
            number,
            {
                temp: number[];
                precip: number[];
                snow: number[];
                uv: number[];
                humidity: number[];
            }
        > = {};

        d.time.forEach((date: string, i: number) => {
            const m = parseInt(date.slice(5, 7));
            if (!months[m])
                months[m] = {
                    temp: [],
                    precip: [],
                    snow: [],
                    uv: [],
                    humidity: [],
                };
            months[m].temp.push(d.temperature_2m_mean[i]);
            months[m].precip.push(d.precipitation_sum[i]);
            months[m].snow.push(d.snowfall_sum[i]);
            months[m].uv.push(d.uv_index_max[i]);
            months[m].humidity.push(d.relative_humidity_2m_mean[i]);
        });

        const avg = (arr: number[]) =>
            arr.reduce((a, b) => a + b, 0) / arr.length;
        const sum = (arr: number[]) => arr.reduce((a, b) => a + b, 0);

        const result = Object.entries(months).map(([m, v]) => ({
            month: parseInt(m),
            temp: Math.round(avg(v.temp) * 10) / 10,
            precip: Math.round(sum(v.precip) * 10) / 10,
            snow: Math.round(sum(v.snow) * 10) / 10,
            uv: Math.round(avg(v.uv) * 10) / 10,
            humidity: Math.round(avg(v.humidity) * 10) / 10,
        }));

        await redisClient.set(`weather-${address_id}`, result, {
            ex: 2592000,
        });
        return respond(ok(result));
    } catch (error) {
        return respond(handleError(error));
    }
}
