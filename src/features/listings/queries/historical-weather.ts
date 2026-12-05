import { useQuery } from '@tanstack/react-query';
import { fetchHistoricalWeather } from '../services/fetch-historical-weather';

export const historicalWeatherKeys = {
    getHistoricalWeather: (lat: number, lon: number) => [
        'get_historical_weather',
        lat,
        lon,
    ],
};

export const useHistoricalWeather = (lat: number, lon: number) => {
    return useQuery({
        queryKey: historicalWeatherKeys.getHistoricalWeather(lat, lon),
        queryFn: ({ signal }) => fetchHistoricalWeather(lat, lon, signal),
    });
};
