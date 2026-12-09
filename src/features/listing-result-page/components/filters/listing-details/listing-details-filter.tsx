import Callout from '@/components/ui/callout';
import ListingTypeFilter from './listing-type-filter';
import DayOnPlatformFilter from './day-on-platform-filter';

const ListingDetailsFilter = () => {
    return (
        <Callout title="Listing Details">
            <div className="flex flex-col gap-y-4">
                <ListingTypeFilter />
                <DayOnPlatformFilter />
            </div>
        </Callout>
    );
};

export default ListingDetailsFilter;
