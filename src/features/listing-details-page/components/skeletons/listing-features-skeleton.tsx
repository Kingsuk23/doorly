import Panel from '@/components/shared/panel';
import { Skeleton } from '@/components/ui/skeleton';
import FeaturesSectionSkeleton from './feature-section-skeleton';
import FeaturesRowSkeleton from './features-row-skeleton';

const ListingFeaturesSkeleton = () => {
    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <Skeleton className="h-4 w-30" />
                <div className="grid md:grid-cols-2 space-y-6 grid-cols-1">
                    <FeaturesSectionSkeleton>
                        <FeaturesRowSkeleton />
                        <FeaturesRowSkeleton />
                        <FeaturesRowSkeleton />
                        <FeaturesRowSkeleton />
                        <FeaturesRowSkeleton />
                        <FeaturesRowSkeleton />
                        <FeaturesRowSkeleton />
                        <FeaturesRowSkeleton />
                        <FeaturesRowSkeleton />
                        <FeaturesRowSkeleton />
                    </FeaturesSectionSkeleton>

                    <FeaturesSectionSkeleton>
                        <FeaturesRowSkeleton />
                        <FeaturesRowSkeleton />
                    </FeaturesSectionSkeleton>

                    <FeaturesSectionSkeleton>
                        <FeaturesRowSkeleton />
                        <FeaturesRowSkeleton />
                    </FeaturesSectionSkeleton>

                    {Array.from({ length: 12 }).map((_, index) => (
                        <FeaturesSectionSkeleton key={index}>
                            <Skeleton className="w-25 h-2" />
                        </FeaturesSectionSkeleton>
                    ))}
                </div>
            </div>
        </Panel>
    );
};

export default ListingFeaturesSkeleton;
