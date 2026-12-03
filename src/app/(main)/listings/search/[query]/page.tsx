import ListingsContent from '@/features/listings/components/listing-content';
import ListingContentSkeleton from '@/features/listings/components/skeleton/listing-content-skeleton';
import { Suspense } from 'react';

const Listings = ({
    searchParams,
    params,
}: PageProps<'/listings/search/[query]'>) => {
    return (
        <main className="max-w-7xl mx-auto flex flex-col justify-between md:px-4 px-2">
            <Suspense fallback={<ListingContentSkeleton />}>
                <ListingsContent params={params} searchParams={searchParams} />
            </Suspense>
        </main>
    );
};

export default Listings;
