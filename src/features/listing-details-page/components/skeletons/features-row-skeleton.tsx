import { Skeleton } from '@/components/ui/skeleton';

const FeaturesRowSkeleton = () => {
    return (
        <div className="flex flex-col gap-2">
            <Skeleton className="w-16 h-2" />
            <Skeleton className="w-26 h-2" />
        </div>
    );
};

export default FeaturesRowSkeleton;
