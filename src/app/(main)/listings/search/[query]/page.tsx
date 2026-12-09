import { Suspense } from 'react';

import ListingContentSkeleton from '@/features/listings/components/skeleton/listing-content-skeleton';
import ListingsResultContent from '@/features/listing-result-page/components/listing-result-content';

const ListingsResult = ({
    searchParams,
    params,
}: PageProps<'/listings/search/[query]'>) => {
    return (
        <main className="max-w-7xl mx-auto flex flex-col justify-between md:px-4 px-2">
            <Suspense fallback={<ListingContentSkeleton />}>
                <ListingsResultContent
                    params={params}
                    searchParams={searchParams}
                />
            </Suspense>
        </main>
    );
};

export default ListingsResult;
