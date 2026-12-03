import { toast } from '@/components/ui/toast';
import { getPropertyId } from '@/features/properties/actions/property-actions';
import MediaGallery from './media-gallery';

interface ListingDetailsPageContent {
    params: Promise<{ id: string }>;
}

const ListingDetailsPageContent = async ({
    params,
}: ListingDetailsPageContent) => {
    const { id } = await params;

    const property = await getPropertyId(id);

    if (!property.success) {
        toast.add({ type: 'error', description: property.error.message });
        return;
    }

    return (
        <>
            <MediaGallery
                medias={property.data?.media}
                propertyId={id}
                likedId={property.data?.favorite?.id}
            />
        </>
    );
};

export default ListingDetailsPageContent;
