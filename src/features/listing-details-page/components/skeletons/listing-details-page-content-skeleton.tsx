import FeaturedListingsSkeleton from '@/features/home/featured/components/skeleton/featured-listings-skeleton';
import AroundThisListingSkeleton from './around-this-listing-skeleton';
import HistoricalWeatherSkeleton from './historical-weather-skeleton';
import HistorySkeleton from './history-skeleton';
import ListingAboutSkeleton from './listing-about-skeleton';
import ListingFeaturesSkeleton from './listing-features-skeleton';
import ListingOpenHouseSkeleton from './listing-open-house-skeleton';
import ListingSummerySkeleton from './listing-summery-skeleton';
import MediaGallerySkeleton from './media-gallery-skeleton';
import SchoolsSkeleton from './schools-skeleton';
import Panel from '@/components/shared/panel';
import RequestShowingFormSkeleton from './request-showing-from-skeleton';

const ListingDetailsPageContentSkeleton = () => {
    return (
        <>
            <MediaGallerySkeleton />

            <div className="grid lg:grid-cols-3 grid-cols-1 gap-2 mt-2 w-full">
                <div className="flex flex-col gap-y-2 col-span-2">
                    <ListingSummerySkeleton />
                    <ListingAboutSkeleton />
                    <ListingOpenHouseSkeleton />
                    <AroundThisListingSkeleton />
                    <SchoolsSkeleton />
                    <HistoricalWeatherSkeleton />
                    <ListingFeaturesSkeleton />
                    <HistorySkeleton />
                </div>
                <div className="h-full relative hidden lg:block">
                    <Panel className="h-fit sticky top-16 left-0">
                        <RequestShowingFormSkeleton />
                    </Panel>
                </div>
            </div>
            <FeaturedListingsSkeleton className="mt-0 my-4 md:px-0 px-0" />
        </>
    );
};

export default ListingDetailsPageContentSkeleton;
