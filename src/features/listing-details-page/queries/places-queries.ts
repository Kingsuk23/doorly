import { useQuery } from '@tanstack/react-query';
import { fetchSchools } from '../services/fetch-places';

export const placesKeys = {
    getSchools: (lat: number, lon: number, address_id: string) => [
        'get_schools',
        lat,
        lon,
        address_id,
    ],
};

export const useSchools = (lat: number, lon: number, address_id: string) => {
    return useQuery({
        queryKey: placesKeys.getSchools(lat, lon, address_id),
        queryFn: ({ signal }) => fetchSchools(lat, lon, address_id, signal),
    });
};
