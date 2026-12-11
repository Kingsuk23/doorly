import { getListing } from '@/features/listing-result-page/actions/listing-search-action';
import SearchToolbar from '@/features/listing-result-page/components/search-toolbar';
import { loadSearchParams } from '@/lib/search-params';
import PropertyTypeFilters from './filters/property-type-filter';
import SortDropdown from './filters/sort-dropdown';
import ListingResultLayout from './listing-result-layout';
import ListingsEmptyState from '@/features/listing-result-page/components/listing-empty-state';
import ListingResults from './listing-results';

interface ListingsResultContentProps {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
    params: Promise<{
        query: string;
    }>;
}

const ListingsResultContent = async ({
    params,
    searchParams,
}: ListingsResultContentProps) => {
    const queryParams = await loadSearchParams(searchParams);

    const { query } = await params;

    const result = await getListing(queryParams, query);

    if (!result.success) {
        return null;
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
                        <ListingResultLayout />
                    </div>
                </div>

                <h1 className="text-xl font-semibold md:hidden">
                    Home for {queryParams.listing_type} near {query}
                </h1>
            </div>

            {listings.length === 0 ? (
                <ListingsEmptyState />
            ) : (
                <ListingResults
                    listings={listings}
                    totalCount={result.data.total}
                />
            )}
        </div>
    );
};

export default ListingsResultContent;
