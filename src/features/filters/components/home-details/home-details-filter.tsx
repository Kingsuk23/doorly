import Callout from '@/components/ui/callout';
import LivingAreaSize from './living-area-size';
import LotSizeFilter from './lot-size-filter';
import HomeAge from './home-age';
import SegmentedControl from '@/components/shared/segmented-control';
import { useFilter } from '@/features/search/hooks/use-filter';
import { Garage } from '../../constants/garage';
import { Stories } from '../../constants/stories';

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
                    options={Garage}
                    onChange={(value) => setFilter({ garage: value })}
                />
                <SegmentedControl
                    label="Stories"
                    value={filter.stories}
                    options={Stories}
                    onChange={(value) => setFilter({ stories: value })}
                />
            </div>
        </Callout>
    );
};

export default HomeDetailsFilter;
