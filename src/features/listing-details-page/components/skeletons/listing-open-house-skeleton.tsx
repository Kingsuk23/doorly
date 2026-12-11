import Panel from '@/components/shared/panel';
import { Skeleton } from '@/components/ui/skeleton';
import OpenHouseCardSkeleton from './open-house-card-skeleton';

const ListingOpenHouseSkeleton = () => {
    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <Skeleton className="w-30 h-4" />
                <div className="flex overflow-x-scroll no-scrollbar gap-6">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <OpenHouseCardSkeleton key={index} />
                    ))}
                </div>
            </div>
        </Panel>
    );
};

export default ListingOpenHouseSkeleton;
