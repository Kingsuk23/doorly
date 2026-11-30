'use client';
import { useFilter } from '@/features/search/hooks/use-filter';
import { SORT_OPTIONS } from '../constants/sort';
import {
    DropdownMenu,
    DropdownMenuGroup,
    DropdownMenuContent,
    DropdownMenuTrigger,
    DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { ArrowDownWideNarrow, ChevronDown } from 'lucide-react';

const SortDropdown = () => {
    const { filter, setFilter } = useFilter();
    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="flex px-2 py-1 rounded-md border outline-none border-input items-center gap-2 cursor-pointer text-base w-fit">
                <ArrowDownWideNarrow
                    size={16}
                    className="text-muted-foreground"
                />
                {SORT_OPTIONS.find((o) => o.value === filter.sort)?.label ??
                    'Sort by'}
                <ChevronDown size={16} className="text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-fit">
                <DropdownMenuGroup>
                    {SORT_OPTIONS.map((item) => (
                        <DropdownMenuItem
                            key={item.label}
                            onClick={() =>
                                setFilter({ sort: item.value, page: 1 })
                            }
                        >
                            {item.label}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default SortDropdown;
