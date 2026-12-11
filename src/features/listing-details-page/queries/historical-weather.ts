import { useQuery } from '@tanstack/react-query';
import { fetchHistoricalWeather } from '../services/fetch-historical-weather';

export const historicalWeatherKeys = {
    getHistoricalWeather: (lat: number, lon: number, address_id: string) => [
        'get_historical_weather',
        lat,
        lon,
        address_id,
    ],
};

export const useHistoricalWeather = (
    lat: number,
    lon: number,
    address_id: string,
) => {
    return useQuery({
        queryKey: historicalWeatherKeys.getHistoricalWeather(
            lat,
            lon,
            address_id,
        ),
        queryFn: ({ signal }) =>
            fetchHistoricalWeather(lat, lon, address_id, signal),
    });
};
