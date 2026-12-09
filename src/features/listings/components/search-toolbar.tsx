'use client';

import { Filter, Loader, Save } from 'lucide-react';
import { useUrl } from 'nextjs-current-url';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import dynamic from 'next/dynamic';

import { Button } from '@/components/ui/button';
import LocationSearch from '@/components/shared/location-search';
import { useSaveSearchMutation } from '../queries/save-search-queries';

const FilterDrawer = dynamic(
    () => import('../../listing-result-page/components/filters/filter-drawer'),
    { ssr: false },
);

const SearchToolbar = () => {
    const [open, setOpen] = useState(false);

    const { href: currentUrl } = useUrl() ?? {};

    const { mutate, isPending, isError, error, isSuccess } =
        useSaveSearchMutation();

    useEffect(() => {
        if (isSuccess) {
            toast.success('successfully save this search');
        } else if (isError) {
            toast.error(error.message ?? 'Something went wrong');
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
