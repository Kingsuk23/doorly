import SegmentedControl from '@/components/shared/segmented-control';
import { useFilter } from '@/hooks/use-filter';
import { ROOM_VALUES } from '../../constants/room-values';
import Callout from '@/components/ui/callout';

const RoomsFilter = () => {
    const { filter, setFilter } = useFilter();
    return (
        <Callout title="Rooms" CallOutState={true}>
            <div className="flex flex-col gap-y-4">
                <SegmentedControl
                    label="Bedrooms"
                    value={filter.bedrooms}
                    options={ROOM_VALUES}
                    onChange={(value) => setFilter({ bedrooms: value })}
                />
                <SegmentedControl
                    label="Bathrooms"
                    value={filter.bathrooms}
                    options={ROOM_VALUES}
                    onChange={(value) => setFilter({ bathrooms: value })}
                />
            </div>
        </Callout>
    );
};

export default RoomsFilter;
