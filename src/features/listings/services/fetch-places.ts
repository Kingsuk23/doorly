import { fetchApi } from '@/lib/api/client';
import { ApiResponse } from '@/lib/api/result';
import { SchoolsType } from '../types';

export const fetchSchools = async (
    lat: number,
    lon: number,
    signal?: AbortSignal,
): Promise<ApiResponse<SchoolsType[]>> => {
    const params = new URLSearchParams({
        lat: String(lat),
        lng: String(lon),
        categories: 'education.school',
        radius: String(5000),
    });

    const res = await fetchApi<SchoolsType[]>(`/api/places?${params}`, {
        signal,
    });

    if (!res.success) {
        throw new Error(res.error.message);
    }

    return res;
};
