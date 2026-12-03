import { Skeleton } from '@/components/ui/skeleton';
import SearchToolbarSkeleton from './search-toolbar-skeleton';
import PropertyTypeFiltersSkeleton from './property-type-filter-skeleton';
import ListingPropertyCardSkeleton from './listing-property-card-skeleton';

const ListingContentSkeleton = () => {
    return (
        <div className="mt-6">
            <div className="flex flex-col gap-6">
                <div className="flex gap-3 items-center justify-between">
                    <Skeleton className="h-5 w-40" />
                    <SearchToolbarSkeleton />
                </div>

                <PropertyTypeFiltersSkeleton />

                <div className="flex justify-between items-center">
                    <Skeleton className="h-3 w-16" />

                    <div className="flex gap-2 items-center">
                        <Skeleton className="h-10 w-30 rounded-md" />
                        <Skeleton className="h-10 w-35 rounded-full" />
                    </div>
                </div>

                <Skeleton className="h-5 w-40 md:hidden" />
            </div>

            <div className="min-h-0 flex-col flex">
                <div className="min-h-0 flex-1 p-0.5">
                    <div className="grid grid-cols-1 auto-rows-max gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: 18 }).map((_, index) => (
                            <ListingPropertyCardSkeleton key={index} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListingContentSkeleton;
