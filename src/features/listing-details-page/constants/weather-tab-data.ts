import { weatherData } from '../types';

export const chatsBars: {
    label: string;
    value: weatherData;
    hint: string;
}[] = [
    {
        label: 'Temperate',
        value: 'temp',
        hint: 'Average temperatures (°c)',
    },
    {
        label: 'Precipitins',
        value: 'precip',
        hint: 'Average cumulative precipitation (mm)',
    },
    {
        label: 'Snowfall',
        value: 'snow',
        hint: 'Average cumulative snowfall (inches)',
    },
    {
        label: 'UV index',
        value: 'uv',
        hint: 'Average UV index',
    },
    {
        label: 'Humidity',
        value: 'humidity',
        hint: 'Average relative humidity (%)',
    },
];
