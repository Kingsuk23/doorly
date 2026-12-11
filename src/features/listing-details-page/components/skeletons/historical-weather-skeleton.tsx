import Panel from '@/components/shared/panel';
import { Skeleton } from '@/components/ui/skeleton';
import { BarChartSkeleton } from './bar-chart-skeleton';

const HistoricalWeatherSkeleton = () => {
    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <Skeleton className="h-4 w-30 rounded-md" />
                <Skeleton className="h-2 w-25 rounded-md" />

                <div className="flex items-center gap-3">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <Skeleton className="h-8 w-20 rounded-md" key={index} />
                    ))}
                </div>
                <BarChartSkeleton />
            </div>
        </Panel>
    );
};

export default HistoricalWeatherSkeleton;
