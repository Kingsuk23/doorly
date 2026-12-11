import { Skeleton } from '@/components/ui/skeleton';

const OpenHouseCardSkeleton = () => {
    return (
        <div className="p-4 flex flex-col gap-4 border border-border-mute rounded-xl w-60 shrink-0">
            <div className="flex gap-2 items-center">
                <Skeleton className="size-4 rounded-md" />
                <Skeleton className="h-2 w-20" />
            </div>
            <div className="flex gap-2 items-center">
                <Skeleton className="size-4 rounded-md" />
                <Skeleton className="h-2 w-20" />
            </div>
        </div>
    );
};

export default OpenHouseCardSkeleton;
