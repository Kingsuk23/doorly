import { Skeleton } from '@/components/ui/skeleton';

const ListingTravelTimeSkeleton = () => {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
                <div className="flex flex-col gap-1">
                    <Skeleton className="h-3 w-30 rounded-ful" />

                    <Skeleton className="h-2 w-25" />
                </div>
                <div
                    role="group"
                    aria-label="Listing view"
                    className="relative inline-flex w-fit items-center rounded-full bg-muted p-2 max-md:hidden gap-2"
                >
                    {Array.from({ length: 4 }).map((_, index) => (
                        <Skeleton className="size-6 rounded-md" key={index} />
                    ))}
                </div>
                <Skeleton className="h-8 w-25 md:hidden" />
            </div>

            <Skeleton className="h-10 w-full rounded-md" />
        </div>
    );
};

export default ListingTravelTimeSkeleton;
