import Panel from '@/components/shared/panel';
import { Skeleton } from '@/components/ui/skeleton';
import NearbyItemSkeleton from './nearby-item-skeleton';

const SchoolsSkeleton = () => {
    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <Skeleton className="h-4 w-30" />

                {Array.from({ length: 5 }, (_, i) => (
                    <NearbyItemSkeleton key={i} index={i} />
                ))}
            </div>
        </Panel>
    );
};

export default SchoolsSkeleton;
