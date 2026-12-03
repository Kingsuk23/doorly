import { searchParams } from '@/features/search/search-params';
import { useSearchParams } from 'next/navigation';
import { useQueryStates } from 'nuqs';
import { useCallback } from 'react';

const NON_FILTER_KEYS = ['page', 'sort'];

export const useFilter = () => {
    const [filter, setFilter] = useQueryStates(searchParams, {
        history: 'push',
        clearOnDefault: true,
        shallow: false,
        limitUrlUpdates: {
            method: 'throttle',
            timeMs: 300,
        },
    });

    const urlParams = useSearchParams();

    const clearFilter = useCallback(() => setFilter(null), [setFilter]);
    const hasFilters = Object.keys(searchParams).some(
        (key) => !NON_FILTER_KEYS.includes(key) && urlParams.has(key),
    );

    return { filter, setFilter, clearFilter, hasFilters };
};
