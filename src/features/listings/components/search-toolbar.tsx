'use client';

import { Button } from '@/components/ui/button';
import LocationSearch from '@/features/search/components/location-search';
import { Filter, Loader, Save } from 'lucide-react';
import { useSaveSearchMutation } from '../queries/save-search-queries';
import { useEffect, useState } from 'react';
import { toast } from '@/components/ui/toast';
import { useUrl } from 'nextjs-current-url';
import FilterDrawer from '../../filters/components/filter-drawer';

const SearchToolbar = () => {
    const [open, setOpen] = useState(false);

    const { href: currentUrl } = useUrl() ?? {};
    const { mutate, isPending, isError, error, isSuccess } =
        useSaveSearchMutation();

    useEffect(() => {
        if (isError) {
            toast.add({ type: 'error', description: error.message });
        }
        if (isSuccess) {
            toast.add({
                type: 'success',
                description: 'successfully save this search',
            });
        }
    }, [error, isError, isSuccess]);

    return (
        <div className="flex w-full items-center gap-2 md:w-auto">
            <LocationSearch />

            <Button
                variant="outline"
                className="h-10"
                onClick={() => setOpen(true)}
            >
                <Filter /> Filters
            </Button>

            <Button
                className="h-10 hidden md:flex"
                disabled={isPending}
                onClick={() => mutate(currentUrl)}
            >
                {isPending ? <Loader className="animate-spin" /> : <Save />}
                Save Search
            </Button>

            <FilterDrawer open={open} setOpen={setOpen} />
        </div>
    );
};

export default SearchToolbar;
