import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useFilter } from '@/hooks/use-filter';

import { MAX_HOME_AGE, MIN_HOME_AGE } from '../../../constants/home-age';

const HomeAge = () => {
    const { filter, setFilter } = useFilter();
    return (
        <div className="flex flex-col gap-2">
            <span>Home age</span>
            <div className="flex gap-2 items-center w-full">
                <Select
                    value={filter.min_home_age}
                    onValueChange={(value) =>
                        setFilter({ min_home_age: value })
                    }
                    items={MIN_HOME_AGE.map((t) => ({
                        value: t.value,
                        label: t.label,
                    }))}
                >
                    <SelectTrigger className="flex-1 h-10">
                        <SelectValue placeholder="No min" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            {MIN_HOME_AGE.map((t) => (
                                <SelectItem
                                    disabled={
                                        filter.max_home_age !== null &&
                                        t.value !== null &&
                                        filter.max_home_age > 0 &&
                                        t.value > 0 &&
                                        t.value > filter.max_home_age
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
                    value={filter.max_home_age}
                    onValueChange={(value) =>
                        setFilter({ max_home_age: value })
                    }
                    items={MAX_HOME_AGE.map((t) => ({
                        value: t.value,
                        label: t.label,
                    }))}
                >
                    <SelectTrigger className="flex-1 h-10">
                        <SelectValue placeholder="No max" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            {MAX_HOME_AGE.map((t) => (
                                <SelectItem
                                    disabled={
                                        filter.min_home_age !== null &&
                                        t.value !== null &&
                                        filter.min_home_age > 0 &&
                                        t.value > 0 &&
                                        t.value < filter.min_home_age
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

export default HomeAge;
