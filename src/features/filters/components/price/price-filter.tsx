import { useFilter } from '@/features/search/hooks/use-filter';
import PriceGraphHistogram from './price-graph-histogram';
import Callout from '@/components/ui/callout';
import {
    MaxPriceOptions,
    MinPriceOptions,
    PRICE_DATA,
} from '../../constants/price-options';
import { Slider } from '@/components/ui/slider';
import {
    Combobox,
    ComboboxContent,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from '@/components/ui/combobox';

const PriceFilter = () => {
    const { filter, setFilter } = useFilter();

    const priceFilterData = PRICE_DATA.map((d) => ({
        ...d,
        active: d.price >= filter.min_price && d.price <= filter.max_price,
    }));

    const handlePriceSlider = (value: number | readonly number[]) => {
        if (!Array.isArray(value)) return;

        const [min, max] = value;

        setFilter({
            min_price: min,
            max_price: max,
        });
    };

    return (
        <Callout title="Price" CallOutState={true}>
            <PriceGraphHistogram data={priceFilterData} />
            <Slider
                value={[filter.min_price, filter.max_price]}
                min={0}
                max={10000000}
                step={50000}
                onValueChange={handlePriceSlider}
            />
            <div className="flex gap-3 items-center mt-4">
                <Combobox
                    items={MinPriceOptions}
                    filter={null}
                    inputValue={filter.min_price === 0 ? '' : filter.min_price}
                    onInputValueChange={(e) =>
                        setFilter({ min_price: Number(e) })
                    }
                >
                    <ComboboxInput
                        placeholder="No min"
                        className="h-10 w-full"
                    />
                    <ComboboxContent>
                        <ComboboxList>
                            {(item: { label: string; value: number }) => (
                                <ComboboxItem
                                    key={`min-${item.label}`}
                                    value={item.value}
                                >
                                    {item.label}
                                </ComboboxItem>
                            )}
                        </ComboboxList>
                    </ComboboxContent>
                </Combobox>
                <Combobox
                    items={MaxPriceOptions}
                    filter={null}
                    inputValue={
                        filter.max_price === 10000000 || filter.max_price === 0
                            ? ''
                            : filter.max_price
                    }
                    onInputValueChange={(e) =>
                        setFilter({
                            max_price: Number(e) === 0 ? 10000000 : Number(e),
                        })
                    }
                >
                    <ComboboxInput
                        placeholder="No max"
                        className="h-10 w-full"
                    />
                    <ComboboxContent>
                        <ComboboxList>
                            {(item: { label: string; value: number }) => (
                                <ComboboxItem
                                    key={`max-${item.label}`}
                                    value={item.value}
                                >
                                    {item.label}
                                </ComboboxItem>
                            )}
                        </ComboboxList>
                    </ComboboxContent>
                </Combobox>
            </div>
        </Callout>
    );
};

export default PriceFilter;
