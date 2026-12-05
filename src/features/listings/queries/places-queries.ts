import { useQuery } from '@tanstack/react-query';
import { fetchSchools } from '../services/fetch-places';

export const placesKeys = {
    getSchools: (lat: number, lon: number) => ['get_schools', lat, lon],
};

export const useSchools = (lat: number, lon: number) => {
    return useQuery({
        queryKey: placesKeys.getSchools(lat, lon),
        queryFn: ({ signal }) => fetchSchools(lat, lon, signal),
    });
};
