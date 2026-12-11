import { Skeleton } from '@/components/ui/skeleton';

const NAME_WIDTHS = ['w-40', 'w-32', 'w-48', 'w-36', 'w-44'];

const NearbyItemSkeleton = ({ index = 0 }: { index?: number }) => (
    <li className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
        <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
                <Skeleton
                    className={`h-5 ${NAME_WIDTHS[index % NAME_WIDTHS.length]}`}
                />
                <Skeleton className="h-5 w-14 rounded-full" />
            </div>

            <Skeleton className="h-4 w-52 max-w-full" />
        </div>

        <div className="flex shrink-0 items-center gap-1">
            <Skeleton className="size-4 rounded-full" />
            <Skeleton className="h-4 w-12" />
        </div>
    </li>
);

export default NearbyItemSkeleton;
