import { ApiSuccess } from '@/lib/api/result';
import {
    FetchRoutingTimeParams,
    GeoapifyFormattedAutocompleteJSON,
    TravelResult,
} from '../types';
import { fetchApi } from '@/lib/api/client';

export const fetchAddressSuggestion = async (
    text: string,
    signal?: AbortSignal,
): Promise<ApiSuccess<GeoapifyFormattedAutocompleteJSON[]>> => {
    const res = await fetchApi<GeoapifyFormattedAutocompleteJSON[]>(
        `/api/address/auto-complete?text=${encodeURIComponent(text)}`,
        {
            signal,
        },
    );

    if (!res.success) {
        throw new Error(res.error.message);
    }

    return res;
};

export const fetchRoutingTime = async ({
    from_lat,
    from_lng,
    to_lat,
    to_lng,
    mode,
    signal,
}: FetchRoutingTimeParams): Promise<ApiSuccess<TravelResult>> => {
    const params = new URLSearchParams({
        mode,
        from_lat: String(from_lat),
        from_lng: String(from_lng),
        to_lat: String(to_lat),
        to_lng: String(to_lng),
    });

    const res = await fetchApi<TravelResult>(`/api/address/routing?${params}`, {
        signal,
    });

    if (!res.success) {
        throw new Error(res.error.message);
    }

    return res;
};
