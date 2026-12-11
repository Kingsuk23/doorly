import { Suspense } from 'react';

import ListingDetailsPageContent from '@/features/listing-details-page/components/listing-details-page-content';
import ListingDetailsPageContentSkeleton from '@/features/listing-details-page/components/skeletons/listing-details-page-content-skeleton';

const ListingDetailsPage = ({ params }: PageProps<'/listings/[id]'>) => {
    return (
        <main className="max-w-7xl mx-auto flex flex-col justify-between md:px-4 px-2 bg-muted">
            <Suspense fallback={<ListingDetailsPageContentSkeleton />}>
                <ListingDetailsPageContent params={params} />
            </Suspense>
        </main>
    );
};

export default ListingDetailsPage;
