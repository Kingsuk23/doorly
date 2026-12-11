import { fetchApi } from '@/lib/api/client';
import { ApiResponse } from '@/lib/api/result';
import { historicalWeather } from '../../listings/types';

export const fetchHistoricalWeather = async (
    lat: number,
    lon: number,
    address_id: string,
    signal?: AbortSignal,
): Promise<ApiResponse<historicalWeather[]>> => {
    const params = new URLSearchParams({
        lat: String(lat),
        lon: String(lon),
        address_id,
    });

    const res = await fetchApi<historicalWeather[]>(`/api/weather?${params}`, {
        signal,
    });

    if (!res.success) {
        throw new Error(res.error.message);
    }

    return res;
};
