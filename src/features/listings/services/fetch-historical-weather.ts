import { fetchApi } from '@/lib/api/client';
import { ApiResponse } from '@/lib/api/result';
import { historicalWeather } from '../types';

export const fetchHistoricalWeather = async (
    lat: number,
    lon: number,
    signal?: AbortSignal,
): Promise<ApiResponse<historicalWeather[]>> => {
    const params = new URLSearchParams({ lat: String(lat), lon: String(lon) });

    const res = await fetchApi<historicalWeather[]>(`/api/weather?${params}`, {
        signal,
    });

    if (!res.success) {
        throw new Error(res.error.message);
    }

    return res;
};
