import AroundThisListing from './around-this-listing';
import { getPropertyById } from '../actions/property-actions';
import HistoricalWeather from './historical-weather';
import ListingOpenHouse from './listing-open-house';
import RecommendedHouse from './recommended-house';
import ListingFeatures from './listing-features';
import ListingSummery from './listing-summery';
import MediaGallery from './media-gallery';
import ListingAbout from './listing-about';
import Schools from './schools';
import History from './history';
import Panel from '@/components/shared/panel';
import RequestShowingForm from './forms/request-showing-form';

interface ListingDetailsPageContent {
    params: Promise<{ id: string }>;
}

const ListingDetailsPageContent = async ({
    params,
}: ListingDetailsPageContent) => {
    const { id } = await params;

    const result = await getPropertyById(id);

    if (!result.success) {
        return null;
    }

    const property = result.data;
    const media = property?.media;
    const listing = property?.listing;
    const address = property?.address;
    const city = address?.city;
    const postalCode = address?.postalCode;

    return (
        <>
            <MediaGallery
                medias={media}
                propertyId={id}
                likedId={property?.favorite?.id}
            />

            <div className="grid lg:grid-cols-3 grid-cols-1 gap-2 mt-2 w-full">
                <div className="flex flex-col gap-y-2 col-span-2">
                    <ListingSummery
                        listing_type={listing?.listing_type}
                        area_size={property?.livingAreaSqft}
                        bathrooms={property?.bathrooms}
                        bedrooms={property?.bedrooms}
                        city={city?.name}
                        pin_code={postalCode?.code}
                        price={listing?.price}
                        lat={address?.latitude}
                        lng={address?.longitude}
                        street_address={address?.streetLine1}
                    />
                    <ListingAbout
                        description={listing?.description}
                        build_year={property?.yearBuilt}
                        garage={property?.garageSpaces}
                        lot_size={property?.lotSizeSqft}
                        price_per_sqft={listing?.price_per_sqft}
                        property_type={property?.propertyType?.name}
                        agent_name={property?.propertyMember.at(0)?.user?.name}
                        broker_name={
                            property?.propertyMember?.at(0)?.user?.agent?.broker
                                ?.name
                        }
                        contact_email={
                            property?.propertyMember.at(0)?.user?.agent
                                ?.email ||
                            property?.propertyMember.at(0)?.user?.email
                        }
                        listed_at={listing?.listed_at}
                    />
                    <ListingOpenHouse openHouses={listing?.openHouse} />
                    <AroundThisListing
                        lat={address?.latitude}
                        lng={address?.longitude}
                    />
                    <Schools
                        lat={address?.latitude}
                        lng={address?.longitude}
                        address_id={address?.id}
                    />
                    <HistoricalWeather
                        address_id={address?.id}
                        lat={address?.latitude}
                        lng={address?.longitude}
                        city={city?.name}
                        pin_code={postalCode?.code}
                        state={city?.state?.name}
                    />
                    <ListingFeatures
                        bathrooms={property?.bathrooms}
                        bedrooms={property?.bedrooms}
                        coolingType={property?.coolingType}
                        floors={property?.floors}
                        garageSpaces={property?.garageSpaces}
                        heatingType={property?.heatingType}
                        hoaName={property?.hoaName}
                        livingAreaSqft={property?.livingAreaSqft}
                        lotSizeSqft={property?.lotSizeSqft}
                        parcelNumber={property?.parcelNumber}
                        parkingSpaces={property?.parkingSpaces}
                        propertyFeatures={property?.propertyFeatures}
                        property_type={property?.propertyType?.name}
                        yearBuilt={property?.yearBuilt}
                        zoning={property?.zoning}
                    />

                    <History
                        street_address={result.data?.address?.streetLine1}
                        sale_history={result.data?.saleHistory}
                        tax_history={result.data?.taxHistory}
                    />

                    <Panel className="h-fit sticky top-16 left-0 lg:hidden">
                        <RequestShowingForm
                            propertyId={property?.id ?? ''}
                            agentUserId={
                                property?.propertyMember.at(0)?.userId ?? ''
                            }
                        />
                    </Panel>
                </div>
                <div className="h-full relative hidden lg:block">
                    <Panel className="h-fit sticky top-16 left-0">
                        <RequestShowingForm
                            propertyId={property?.id ?? ''}
                            agentUserId={
                                property?.propertyMember.at(0)?.userId ?? ''
                            }
                        />
                    </Panel>
                </div>
            </div>
            <RecommendedHouse
                lat={result.data?.address?.latitude}
                lng={result.data?.address?.longitude}
                listingId={result.data?.listing?.id}
                city={result.data?.address?.city?.name}
            />
        </>
    );
};

export default ListingDetailsPageContent;
