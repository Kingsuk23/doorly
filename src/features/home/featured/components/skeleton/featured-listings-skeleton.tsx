import { Skeleton } from '@/components/ui/skeleton';
import FeaturedListingCardSkeleton from './featured-listing-card-skeleon';
import { cn } from 'cn';

interface FeaturedListingsSkeletonProps {
    className?: string;
}

const FeaturedListingsSkeleton = ({
    className,
}: FeaturedListingsSkeletonProps) => {
    return (
        <div className={cn('px-4 md:px-9 mt-12', className)}>
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <Skeleton className="h-4 w-75 rounded-full" />

                <div className="flex items-center justify-between gap-4 md:justify-end">
                    <div className="rounded-full flex gap-2 items-center h-8 w-fit px-2.5 border border-border">
                        <Skeleton className="md:w-50 w-20 h-2" />
                        <Skeleton className="size-4 rounded-full" />
                    </div>

                    <div className="hidden items-center gap-2 md:flex">
                        <div className="rounded-full size-9 flex justify-center items-center border border-border">
                            <Skeleton className="size-4 rounded-full" />
                        </div>
                        <div className="rounded-full size-9 flex justify-center items-center border border-border">
                            <Skeleton className="size-4 rounded-full" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex gap-3 items-center overflow-x-auto scroll-smooth scrollbar-none mt-6 py-1">
                {Array.from({ length: 15 }).map((_, index) => (
                    <FeaturedListingCardSkeleton key={index} />
                ))}
            </div>
        </div>
    );
};

export default FeaturedListingsSkeleton;
