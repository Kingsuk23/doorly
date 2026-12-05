import { toast } from '@/components/ui/toast';
import { getPropertyId } from '@/features/properties/actions/property-actions';
import MediaGallery from './media-gallery';
import ListingSummery from './listing-summery';
import ListingAbout from './listing-about';
import ListingOpenHouse from './listing-open-house';
import AroundThisListing from './around-this-listing';
import HistoricalWeather from './historical-weather';
import Schools from './schools';
import History from './history';
import RecommendedHouse from './recommended-house';
import Panel from '@/components/shared/panel';

interface ListingDetailsPageContent {
    params: Promise<{ id: string }>;
}

const ListingDetailsPageContent = async ({
    params,
}: ListingDetailsPageContent) => {
    const { id } = await params;

    const result = await getPropertyId(id);

    const sections = new Map<string, { sortOrder: number; names: string[] }>();

    if (!result.success) {
        toast.add({ type: 'error', description: result.error.message });
        return;
    }
    for (const { feature } of result.data?.propertyFeatures ?? []) {
        if (feature === null || feature.category === null) return;
        if (!feature.isActive || !feature.category.isActive) continue;

        const cat = feature.category;
        const entry = sections.get(cat.name) ?? {
            sortOrder: cat.sortOrder,
            names: [],
        };
        entry.names.push(feature.name);
        sections.set(cat.name, entry);
    }

    const featureSections = [...sections.entries()]
        .sort((a, b) => a[1].sortOrder - b[1].sortOrder)
        .map(([name, { names }]) => ({ name, names: names.sort() }));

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
                    <AroundThisListing
                        lat={result.data?.address?.latitude}
                        lon={result.data?.address?.longitude}
                    />
                    <Schools
                        lat={result.data?.address?.latitude}
                        lon={result.data?.address?.longitude}
                    />
                    <HistoricalWeather
                        lat={result.data?.address?.latitude}
                        lon={result.data?.address?.longitude}
                        city={result.data?.address?.city?.name}
                        pin_code={result.data?.address?.postalCode?.code}
                        state={result.data?.address?.city?.state?.name}
                    />
                    <Panel>
                        <div className="flex flex-col gap-4">
                            <h2 className="text-2xl font-bold">
                                Property details
                            </h2>
                            <div className="grid md:grid-cols-2 space-y-6 grid-cols-1">
                                <Section title="Property information">
                                    <Row
                                        label="Property type"
                                        value={result.data?.propertyType?.name}
                                    />
                                    <Row
                                        label="Bedrooms"
                                        value={result.data?.bedrooms}
                                    />
                                    <Row
                                        label="Bathrooms"
                                        value={
                                            result.data?.bathrooms &&
                                            Number(result.data?.bathrooms)
                                        }
                                    />
                                    <Row
                                        label="Living area"
                                        value={
                                            result.data?.livingAreaSqft &&
                                            `${Number(result.data?.livingAreaSqft).toLocaleString()} sq ft`
                                        }
                                    />
                                    <Row
                                        label="Lot size"
                                        value={
                                            result.data?.lotSizeSqft &&
                                            `${Number(result.data?.lotSizeSqft).toLocaleString()} sq ft`
                                        }
                                    />
                                    <Row
                                        label="Stories"
                                        value={result.data?.floors}
                                    />
                                    <Row
                                        label="Year built"
                                        value={result.data?.yearBuilt}
                                    />
                                    <Row
                                        label="APN"
                                        value={result.data?.parcelNumber}
                                    />
                                    <Row
                                        label="Zoning"
                                        value={result.data?.zoning}
                                    />
                                    <Row
                                        label="HOA"
                                        value={result.data?.hoaName}
                                    />
                                </Section>

                                <Section title="Parking">
                                    <Row
                                        label="Parking spaces"
                                        value={result?.data?.parkingSpaces}
                                    />
                                    <Row
                                        label="Garage spaces"
                                        value={result?.data?.garageSpaces}
                                    />
                                </Section>

                                <Section title="Heating & cooling">
                                    <Row
                                        label="Heating"
                                        value={result?.data?.heatingType}
                                    />
                                    <Row
                                        label="Cooling"
                                        value={result?.data?.coolingType}
                                    />
                                </Section>

                                {featureSections.map(({ name, names }) => (
                                    <Section
                                        key={name}
                                        title={`${name} features`}
                                    >
                                        <p className="text-sm text-muted-foreground">
                                            {names.join(', ')}
                                        </p>
                                    </Section>
                                ))}
                            </div>
                        </div>
                    </Panel>
                    <History
                        street_address={result.data?.address?.streetLine1}
                        sale_history={result.data?.saleHistory}
                        tax_history={result.data?.taxHistory}
                    />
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

function Row({ label, value }: { label: string; value?: React.ReactNode }) {
    if (value == null || value === '') return null;
    return (
        <p className="text-sm">
            <span className="text-muted-foreground">{label}: </span>
            {value}
        </p>
    );
}

function Section({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <section className="flex flex-col gap-2">
            <h3 className="text-lg font-semibold">{title}</h3>
            {children}
        </section>
    );
}

export default ListingDetailsPageContent;
