import { fetchApi } from '@/lib/api/client';
import { ApiResponse } from '@/lib/api/result';
import { SchoolsType } from '../../listings/types';

export const fetchSchools = async (
    lat: number,
    lon: number,
    address_id: string,
    signal?: AbortSignal,
): Promise<ApiResponse<SchoolsType[]>> => {
    const params = new URLSearchParams({
        lat: String(lat),
        lng: String(lon),
        address_id,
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
