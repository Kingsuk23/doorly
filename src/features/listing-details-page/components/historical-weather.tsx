'use client';

import { BarChart, Bar, XAxis, ResponsiveContainer, LabelList } from 'recharts';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import Panel from '@/components/shared/panel';
import { useHistoricalWeather } from '../queries/historical-weather';
import { Button } from '@/components/ui/button';
import { weatherData } from '../types';
import { Months } from '../constants/months';
import { chatsBars } from '../constants/weather-tab-data';
import { BarChartSkeleton } from './skeletons/bar-chart-skeleton';
import { Skeleton } from '@/components/ui/skeleton';

interface HistoricalWeatherProps {
    lat: number | null | undefined;
    lng: number | null | undefined;
    city: string | null | undefined;
    state: string | null | undefined;
    pin_code: string | null | undefined;
    address_id: string | undefined;
}

const HistoricalWeather = ({
    lat,
    lng,
    city,
    pin_code,
    state,
    address_id,
}: HistoricalWeatherProps) => {
    const [currentSelectData, setCurrentSelectData] =
        useState<weatherData>('temp');

    const {
        data: result,
        error,
        isError,
        isPending,
    } = useHistoricalWeather(
        lat as number,
        lng as number,
        address_id as string,
    );

    useEffect(() => {
        if (isError) {
            toast.error(error.message);
        } else if (!result?.success && result?.error) {
            toast.error(result.error.message);
        }
    }, [isError, error, result]);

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
                {isPending ? (
                    <>
                        <div className="flex items-center gap-3">
                            {Array.from({ length: 5 }).map((_, index) => (
                                <Skeleton
                                    className="h-8 w-20 rounded-md"
                                    key={index}
                                />
                            ))}
                        </div>
                        <BarChartSkeleton />
                    </>
                ) : !result?.success ? (
                    <p>In this location no weather data found</p>
                ) : (
                    <>
                        <div className="flex items-center gap-3 overflow-x-scroll scrollbar-none">
                            {chatsBars.map((item) => (
                                <Button
                                    disabled={isPending}
                                    key={item.label}
                                    variant={
                                        currentSelectData === item.value
                                            ? 'default'
                                            : 'outline'
                                    }
                                    onClick={() =>
                                        setCurrentSelectData(item.value)
                                    }
                                >
                                    {item.label}
                                </Button>
                            ))}
                        </div>
                        <p>{currentHint[0].hint}</p>

                        <div className="h-60 w-full">
                            <ResponsiveContainer
                                style={{
                                    width: '100%',
                                    height: '100%',
                                }}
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
                                                    : currentSelectData ===
                                                        'temp'
                                                      ? `${Math.round(Number(v))}°`
                                                      : Math.round(Number(v))
                                            }
                                        />
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </>
                )}
            </div>
        </Panel>
    );
};

export default HistoricalWeather;
