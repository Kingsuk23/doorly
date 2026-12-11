import FeaturesSection from './features-sections';
import { featuresSectionType, propertyFeaturesType } from '../types';
import Panel from '@/components/shared/panel';
import FeaturesRow from './features-row';

interface ListingFeathersProps {
    property_type: string | null | undefined;
    bedrooms: number | null | undefined;
    bathrooms: string | null | undefined;
    livingAreaSqft: string | null | undefined;
    lotSizeSqft: string | null | undefined;
    floors: number | null | undefined;
    yearBuilt: number | null | undefined;
    parcelNumber: string | null | undefined;
    zoning: string | null | undefined;
    hoaName: string | null | undefined;
    parkingSpaces: number | null | undefined;
    garageSpaces: number | null | undefined;
    heatingType: string | null | undefined;
    coolingType: string | null | undefined;
    propertyFeatures: propertyFeaturesType;
}

const ListingFeatures = ({
    bathrooms,
    bedrooms,
    coolingType,
    floors,
    garageSpaces,
    heatingType,
    hoaName,
    livingAreaSqft,
    lotSizeSqft,
    parcelNumber,
    parkingSpaces,
    property_type,
    yearBuilt,
    zoning,
    propertyFeatures,
}: ListingFeathersProps) => {
    const sections = new Map<string, { sortOrder: number; names: string[] }>();

    for (const { feature } of propertyFeatures ?? []) {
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
        <Panel>
            <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold">Property details</h2>
                <div className="grid md:grid-cols-2 space-y-6 grid-cols-1">
                    <FeaturesSection title="Property information">
                        <FeaturesRow
                            label="Property type"
                            value={property_type}
                        />
                        <FeaturesRow label="Bedrooms" value={bedrooms} />
                        <FeaturesRow
                            label="Bathrooms"
                            value={bathrooms && Number(bathrooms)}
                        />
                        <FeaturesRow
                            label="Living area"
                            value={
                                livingAreaSqft &&
                                `${Number(livingAreaSqft).toLocaleString()} sq ft`
                            }
                        />
                        <FeaturesRow
                            label="Lot size"
                            value={
                                lotSizeSqft &&
                                `${Number(lotSizeSqft).toLocaleString()} sq ft`
                            }
                        />
                        <FeaturesRow label="Stories" value={floors} />
                        <FeaturesRow label="Year built" value={yearBuilt} />
                        <FeaturesRow label="APN" value={parcelNumber} />
                        <FeaturesRow label="Zoning" value={zoning} />
                        <FeaturesRow label="HOA" value={hoaName} />
                    </FeaturesSection>

                    <FeaturesSection title="Parking">
                        <FeaturesRow
                            label="Parking spaces"
                            value={parkingSpaces}
                        />
                        <FeaturesRow
                            label="Garage spaces"
                            value={garageSpaces}
                        />
                    </FeaturesSection>

                    <FeaturesSection title="Heating & cooling">
                        <FeaturesRow label="Heating" value={heatingType} />
                        <FeaturesRow label="Cooling" value={coolingType} />
                    </FeaturesSection>

                    {featureSections.map(({ name, names }) => (
                        <FeaturesSection key={name} title={`${name} features`}>
                            <p className="text-sm text-muted-foreground">
                                {names.join(', ')}
                            </p>
                        </FeaturesSection>
                    ))}
                </div>
            </div>
        </Panel>
    );
};

export default ListingFeatures;
