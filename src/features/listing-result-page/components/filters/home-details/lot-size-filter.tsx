import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useFilter } from '@/hooks/use-filter';
import {
    MAX_LOT_SIZE_OPTIONS,
    MIN_LOT_SIZE_OPTIONS,
} from '../../../constants/lot-sizes';

const LotSizeFilter = () => {
    const { filter, setFilter } = useFilter();
    return (
        <div className="flex flex-col gap-2">
            <span>Lot size</span>
            <div className="flex gap-2 items-center w-full">
                <Select
                    value={filter.min_lot_size}
                    onValueChange={(value) =>
                        setFilter({ min_lot_size: value })
                    }
                    items={MIN_LOT_SIZE_OPTIONS.map((t) => ({
                        value: t.value,
                        label: t.label,
                    }))}
                >
                    <SelectTrigger className="flex-1 h-10">
                        <SelectValue placeholder="No min" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            {MIN_LOT_SIZE_OPTIONS.map((t) => (
                                <SelectItem
                                    disabled={
                                        filter.max_lot_size !== null &&
                                        t.value !== null &&
                                        filter.max_lot_size > 0 &&
                                        t.value > 0 &&
                                        t.value > filter.max_lot_size
                                    }
                                    key={t.label}
                                    value={t.value}
                                >
                                    {t.label}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
                <Select
                    value={filter.max_lot_size}
                    onValueChange={(value) =>
                        setFilter({ max_lot_size: value })
                    }
                    items={MAX_LOT_SIZE_OPTIONS.map((t) => ({
                        value: t.value,
                        label: t.label,
                    }))}
                >
                    <SelectTrigger className="flex-1 h-10">
                        <SelectValue placeholder="No max" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            {MAX_LOT_SIZE_OPTIONS.map((t) => (
                                <SelectItem
                                    disabled={
                                        filter.min_lot_size !== null &&
                                        t.value !== null &&
                                        filter.min_lot_size > 0 &&
                                        t.value > 0 &&
                                        t.value < filter.min_lot_size
                                    }
                                    key={t.label}
                                    value={t.value}
                                >
                                    {t.label}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
};

export default LotSizeFilter;
