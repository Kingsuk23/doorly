import { loadSearchParams } from '@/features/search/search-params';
import { getListing } from '../actions/listing-action';
import ListingsCards from './listing-cards';
import { toast } from '@/components/ui/toast';
import LocationSearch from '@/features/search/components/location-search';
import { Button } from '@/components/ui/button';
import { Filter, Save } from 'lucide-react';
import PropertyTypeFilters from './property-type-filter';
import SortDropdown from './sort-dropdown';
import ListingView from './listing-view';
import SearchToolbar from './search-toolbar';
import ListingEmptyState from './listing-empty-state';

interface ListingsContentProps {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
    params: Promise<{
        query: string;
    }>;
}

const ListingsContent = async ({
    params,
    searchParams,
}: ListingsContentProps) => {
    const queryParams = await loadSearchParams(searchParams);

    const { query } = await params;

    const result = await getListing(queryParams, query);

    if (!result.success) {
        toast.add({
            type: 'error',
            description: result.error.message,
        });
        return;
    }

    const listings = result.data.items ?? [];

    return (
        <div className="mt-6">
            <div className="flex flex-col gap-6">
                <div className="flex gap-3 items-center justify-between">
                    <h1 className="text-xl font-semibold max-md:hidden">
                        Home for {queryParams.listing_type} near {query}
                    </h1>
                    <SearchToolbar />
                </div>

                <PropertyTypeFilters />

                <div className="flex justify-between items-center">
                    <p className="text-sm">{result.data.total} Homes</p>

                    <div className="flex gap-2 items-center">
                        <SortDropdown />
                        <ListingView />
                    </div>
                </div>

                <h1 className="text-xl font-semibold md:hidden">
                    Home for {queryParams.listing_type} near {query}
                </h1>
            </div>

            {listings.length === 0 ? (
                <ListingEmptyState />
            ) : (
                <ListingsCards
                    properties={listings}
                    totalCount={result.data.total}
                />
            )}
        </div>
    );
};

export default ListingsContent;
