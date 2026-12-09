import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    MAX_SQFT_OPTIONS,
    MIN_SQFT_OPTIONS,
} from '../../../constants/living-area-size';
import { useFilter } from '@/hooks/use-filter';

const LivingAreaSize = () => {
    const { filter, setFilter } = useFilter();
    return (
        <div className="flex flex-col gap-2">
            <span>Living area</span>
            <div className="flex gap-2 items-center w-full">
                <Select
                    value={filter.min_living_area}
                    onValueChange={(value) =>
                        setFilter({ min_living_area: value })
                    }
                    items={MIN_SQFT_OPTIONS.map((t) => ({
                        value: t.value,
                        label: t.label,
                    }))}
                >
                    <SelectTrigger className="flex-1 h-10">
                        <SelectValue placeholder="No min" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            {MIN_SQFT_OPTIONS.map((t) => (
                                <SelectItem
                                    disabled={
                                        filter.max_living_area !== null &&
                                        t.value !== null &&
                                        filter.max_living_area > 0 &&
                                        t.value > 0 &&
                                        t.value > filter.max_living_area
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
                    value={filter.max_living_area}
                    onValueChange={(value) =>
                        setFilter({ max_living_area: value })
                    }
                    items={MAX_SQFT_OPTIONS.map((t) => ({
                        value: t.value,
                        label: t.label,
                    }))}
                >
                    <SelectTrigger className="flex-1 h-10">
                        <SelectValue placeholder="No max" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            {MAX_SQFT_OPTIONS.map((t) => (
                                <SelectItem
                                    disabled={
                                        filter.min_living_area !== null &&
                                        t.value !== null &&
                                        filter.min_living_area > 0 &&
                                        t.value > 0 &&
                                        t.value < filter.min_living_area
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

export default LivingAreaSize;
