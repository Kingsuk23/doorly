'use client';

import Panel from '@/components/shared/panel';
import { useHistoricalWeather } from '../queries/historical-weather';
import { toast } from '@/components/ui/toast';
import { BarChart, Bar, XAxis, ResponsiveContainer, LabelList } from 'recharts';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface HistoricalWeatherProps {
    lat: number | null | undefined;
    lon: number | null | undefined;
    city: string | null | undefined;
    state: string | null | undefined;
    pin_code: string | null | undefined;
}

export const Months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
];

type weatherData = 'temp' | 'precip' | 'snow' | 'uv' | 'humidity';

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

const HistoricalWeather = ({
    lat,
    lon,
    city,
    pin_code,
    state,
}: HistoricalWeatherProps) => {
    const [currentSelectData, setCurrentSelectData] =
        useState<weatherData>('temp');

    const {
        data: result,

        isPending,
    } = useHistoricalWeather(lat as number, lon as number);

    if (!result?.success) {
        toast.add({
            type: 'error',
            description: result?.error.message,
        });
        return;
    }

    const currentHint = chatsBars.filter(
        (item) => currentSelectData === item.value,
    );

    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold">Historical weather</h2>
                <p className="text-sm">
                    {city}, {state}, {pin_code}
                </p>
                <div className="flex items-center gap-3">
                    {chatsBars.map((item) => (
                        <Button
                            disabled={isPending}
                            key={item.label}
                            variant={
                                currentSelectData === item.value
                                    ? 'default'
                                    : 'outline'
                            }
                            onClick={() => setCurrentSelectData(item.value)}
                        >
                            {item.label}
                        </Button>
                    ))}
                </div>
                <p>{currentHint[0].hint}</p>
                {isPending ? (
                    <p>Loadding...</p>
                ) : (
                    <div className="h-60 w-full">
                        <ResponsiveContainer
                            style={{ width: '100%', height: '100%' }}
                        >
                            <BarChart
                                data={result?.data}
                                margin={{
                                    top: 14,
                                }}
                            >
                                <XAxis
                                    dataKey="month"
                                    tickFormatter={(m) => Months[m - 1]}
                                    interval={0}
                                    tickLine={false}
                                    tick={{ fontSize: 14 }}
                                />

                                <Bar
                                    dataKey={currentSelectData}
                                    fill="#000000"
                                    barSize={32}
                                    radius={[10, 10, 0, 0]}
                                >
                                    <LabelList
                                        dataKey={currentSelectData}
                                        position="top"
                                        fontSize={12}
                                        formatter={(v) =>
                                            v == null
                                                ? ''
                                                : currentSelectData === 'temp'
                                                  ? `${Math.round(Number(v))}°`
                                                  : Math.round(Number(v))
                                        }
                                    />
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>
        </Panel>
    );
};

export default HistoricalWeather;
