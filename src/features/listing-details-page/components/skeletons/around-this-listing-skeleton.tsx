import Panel from '@/components/shared/panel';
import { Skeleton } from '@/components/ui/skeleton';
import ListingTravelTimeSkeleton from './listing-travel-time';

const AroundThisListingSkeleton = () => {
    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <Skeleton className="w-30 h-4" />

                <div className="relative h-75 w-full overflow-hidden rounded-md">
                    <Skeleton className="w-full h-full rounded-md" />
                </div>

                <ListingTravelTimeSkeleton />
            </div>
        </Panel>
    );
};

export default AroundThisListingSkeleton;
