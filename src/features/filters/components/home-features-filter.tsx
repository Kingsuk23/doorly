import ChipSelect from '@/components/shared/chip-select';
import Callout from '@/components/ui/callout';
import { useFilter } from '@/features/search/hooks/use-filter';
import { INTERIORS } from '../constants/interiors';
import { EXTERIORS } from '../constants/exteriors';
import { VIEWS } from '../constants/views';

const HomeFeaturesFilter = () => {
    const { filter, setFilter } = useFilter();
    return (
        <Callout title="Home features">
            <div className="flex flex-col gap-y-4">
                <hr className="border-border rounded-full -mx-4" />
                <Callout title="Interior" CallOutState={true}>
                    <ChipSelect
                        onChange={(value) => {
                            setFilter({ interiors: value });
                        }}
                        options={INTERIORS}
                        selectedValues={filter.interiors}
                    />
                </Callout>
                <hr className="border-border rounded-full -mx-4" />
                <Callout title="Exterior" CallOutState={true}>
                    <ChipSelect
                        onChange={(value) => {
                            setFilter({ exteriors: value });
                        }}
                        options={EXTERIORS}
                        selectedValues={filter.exteriors}
                    />
                </Callout>
                <hr className="border-border rounded-full -mx-4" />
                <Callout title="View" CallOutState={true}>
                    <ChipSelect
                        onChange={(value) => {
                            setFilter({ views: value });
                        }}
                        options={VIEWS}
                        selectedValues={filter.views}
                    />
                </Callout>
            </div>
        </Callout>
    );
};

export default HomeFeaturesFilter;
