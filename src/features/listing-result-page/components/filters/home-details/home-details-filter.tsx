import Callout from '@/components/ui/callout';
import LivingAreaSize from './living-area-size';
import LotSizeFilter from './lot-size-filter';
import HomeAge from './home-age';
import SegmentedControl from '@/components/shared/segmented-control';
import { useFilter } from '@/hooks/use-filter';
import { GARAGE } from '../../../constants/garage';
import { STORIES } from '../../../constants/stories';

const HomeDetailsFilter = () => {
    const { filter, setFilter } = useFilter();
    return (
        <Callout title="Home details">
            <div className="flex flex-col gap-y-4">
                <LivingAreaSize />
                <LotSizeFilter />
                <HomeAge />
                <SegmentedControl
                    label="Garage"
                    value={filter.garage}
                    options={GARAGE}
                    onChange={(value) => setFilter({ garage: value })}
                />
                <SegmentedControl
                    label="Stories"
                    value={filter.stories}
                    options={STORIES}
                    onChange={(value) => setFilter({ stories: value })}
                />
            </div>
        </Callout>
    );
};

export default HomeDetailsFilter;
