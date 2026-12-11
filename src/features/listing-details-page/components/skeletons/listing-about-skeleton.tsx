import Panel from '@/components/shared/panel';
import { Skeleton } from '@/components/ui/skeleton';
import { PropertyFactSkeleton } from './property-facts-skeleton';

const ListingAboutSkeleton = () => {
    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <Skeleton className="w-30 h-4" />
                <div className="flex flex-col gap-0.5">
                    <div className="flex flex-col gap-2">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <Skeleton
                                className="rounded-full w-full h-2"
                                key={index}
                            />
                        ))}
                    </div>

                    <Skeleton className="h-3 w-25 rounded-full items-center flex gap-1 cursor-pointer mt-1" />
                </div>
                <div className="grid md:grid-cols-3 grid-cols-2 gap-3">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <PropertyFactSkeleton key={index} />
                    ))}
                </div>
                <div className="flex flex-col gap-2">
                    <Skeleton className="h-2 w-25 rounded-full" />
                    <Skeleton className="h-2 w-35 rounded-full" />
                </div>
                <Skeleton className="h-2 w-20 rounded-full" />
            </div>
        </Panel>
    );
};

export default ListingAboutSkeleton;
