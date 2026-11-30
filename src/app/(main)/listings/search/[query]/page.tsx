import ListingsContent from '@/features/listings/components/listing-content';
import { Suspense } from 'react';

const Listings = ({
    searchParams,
    params,
}: PageProps<'/listings/search/[query]'>) => {
    return (
        <main className="max-w-7xl mx-auto flex flex-col justify-between md:px-4 px-2">
            <Suspense fallback={<p>Loading..</p>}>
                <ListingsContent params={params} searchParams={searchParams} />
            </Suspense>
        </main>
    );
};

export default Listings;
