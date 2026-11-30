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
    const { page, sort } = await loadSearchParams(searchParams);

    const result = await getListing(page, sort);
    const { query } = await params;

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
                        Home for sale near {query}
                    </h1>
                    <div className="flex w-full items-center gap-2 md:w-auto">
                        <LocationSearch />

                        <Button variant="outline" className="h-10">
                            <Filter /> Filters
                        </Button>

                        <Button className="h-10 hidden md:flex">
                            <Save /> Save Search
                        </Button>
                    </div>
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
                    Home for sale near {query}
                </h1>
            </div>

            <ListingsCards
                properties={listings}
                totalCount={result.data.total}
            />
        </div>
    );
};

export default ListingsContent;
