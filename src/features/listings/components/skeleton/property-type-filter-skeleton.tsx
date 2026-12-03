import { Skeleton } from '@/components/ui/skeleton';

const PropertyTypeFiltersSkeleton = () => {
    return (
        <div className="relative flex w-full items-center gap-x-2 overflow-x-hidden">
            {Array.from({ length: 12 }).map((_, index) => {
                return (
                    <Skeleton
                        key={index}
                        className="h-8 w-30 shrink-0 rounded-full"
                    />
                );
            })}
        </div>
    );
};

export default PropertyTypeFiltersSkeleton;
