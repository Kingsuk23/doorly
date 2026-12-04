import ListingDetailsPageContent from '@/features/listings/components/listing-details-page-content';
import { Suspense } from 'react';

const ListingDetailsPage = ({ params }: PageProps<'/listings/[id]'>) => {
    return (
        <main className="max-w-7xl mx-auto flex flex-col justify-between md:px-4 px-2 bg-muted">
            <Suspense fallback={<p>Loading..</p>}>
                <ListingDetailsPageContent params={params} />
            </Suspense>
        </main>
    );
};

export default ListingDetailsPage;
