import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useFilter } from '@/features/search/hooks/use-filter';
import React from 'react';
import { DAY_COUNT } from '../../constants/day-count';

const DayOnPlatformFilter = () => {
    const { filter, setFilter } = useFilter();
    return (
        <div className="flex flex-col gap-y-2">
            <span className="text-base font-semibold text-text-default">
                Days on Nest
            </span>
            <div className="flex gap-y-1 flex-col">
                <span className="text-sm">Select an option</span>
                <Select
                    value={filter.max_lot_size}
                    onValueChange={(value) =>
                        setFilter({ max_lot_size: value })
                    }
                    items={DAY_COUNT.map((t) => ({
                        value: t.value,
                        label: t.label,
                    }))}
                >
                    <SelectTrigger className="w-full h-10">
                        <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            {DAY_COUNT.map((t) => (
                                <SelectItem key={t.label} value={t.value}>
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

export default DayOnPlatformFilter;
