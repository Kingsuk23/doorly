import { Skeleton } from '@/components/ui/skeleton';

const BAR_HEIGHTS = [45, 60, 80, 70, 90, 100, 95, 85, 65, 50, 40, 55];
const MAX_BAR_PX = 190;

export const BarChartSkeleton = () => (
    <div
        className="flex h-60 w-full flex-col pt-3.5"
        aria-busy="true"
        aria-live="polite"
    >
        <span className="sr-only">Loading chart</span>

        <div className="flex min-h-0 flex-1">
            {BAR_HEIGHTS.map((h, i) => (
                <div
                    key={i}
                    className="flex flex-1 flex-col justify-end items-center"
                >
                    <Skeleton
                        className="w-full max-w-8 rounded-b-none rounded-t-[10px]"
                        style={{ height: (h / 100) * MAX_BAR_PX }}
                    />
                </div>
            ))}
        </div>

        <div className="mt-2 flex">
            {BAR_HEIGHTS.map((_, i) => (
                <div key={i} className="flex flex-1 justify-center">
                    <Skeleton className="h-3.5 w-6" />
                </div>
            ))}
        </div>
    </div>
);
