import { toast } from '@/components/ui/toast';
import { getPropertyId } from '@/features/properties/actions/property-actions';
import MediaGallery from './media-gallery';
import ListingSummery from './listing-summery';
import ListingAbout from './listing-about';
import ListingOpenHouse from './listing-open-house';

interface ListingDetailsPageContent {
    params: Promise<{ id: string }>;
}

const ListingDetailsPageContent = async ({
    params,
}: ListingDetailsPageContent) => {
    const { id } = await params;

    const result = await getPropertyId(id);

    if (!result.success) {
        toast.add({ type: 'error', description: result.error.message });
        return;
    }

    return (
        <>
            <MediaGallery
                medias={result.data?.media}
                propertyId={id}
                likedId={result.data?.favorite?.id}
            />

            <div className="flex gap-2 mt-2 w-full">
                <div className="flex flex-col gap-y-4 w-full lg:max-w-198.75 min-w-0">
                    <ListingSummery
                        listing_type={result.data?.listing?.listing_type}
                        area_size={result.data?.livingAreaSqft}
                        bathrooms={result.data?.bathrooms}
                        bedrooms={result.data?.bedrooms}
                        city={result.data?.address?.city?.name}
                        pin_code={result.data?.address?.postalCode?.code}
                        price={result.data?.listing?.price}
                        lat={result.data?.address?.latitude}
                        lon={result.data?.address?.longitude}
                        street_address={result.data?.address?.streetLine1}
                    />
                    <ListingAbout
                        description={result.data?.listing?.description}
                        build_year={result.data?.yearBuilt}
                        garage={result.data?.garageSpaces}
                        lot_size={result.data?.lotSizeSqft}
                        price_per_sqft={result.data?.listing?.price_per_sqft}
                        property_type={result.data?.propertyType?.name}
                        agent_name={
                            result.data?.propertyMember.at(0)?.user?.name
                        }
                        broker_name={
                            result.data?.propertyMember?.at(0)?.user?.agent
                                ?.broker?.name
                        }
                        contact_email={
                            result.data?.propertyMember.at(0)?.user?.agent
                                ?.email ||
                            result.data?.propertyMember.at(0)?.user?.email
                        }
                        listed_at={result.data?.listing?.listed_at}
                    />
                    <ListingOpenHouse
                        openHouses={result.data?.listing?.openHouse}
                    />
                </div>
            </div>
        </>
    );
};

export default ListingDetailsPageContent;
