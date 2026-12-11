import type { InferSelectModel } from 'drizzle-orm';
import type { featureCategory } from '@/db/schemas/feature-category-db-schema';
import type { feature } from '@/db/schemas/feature-db-schema';
import { propertyFeature } from '@/db/schemas/property-features-db-schema';
import { TravelModeType } from './constants/tarvel-mode';

export type featuresSectionType = {
    name: string;
    names: string[];
};

type Category = InferSelectModel<typeof featureCategory>;

type FeatureWithCategory = InferSelectModel<typeof feature> & {
    category: Category | null;
};

type PropertyFeatureItem = InferSelectModel<typeof propertyFeature> & {
    feature: FeatureWithCategory | null;
};

export type propertyFeaturesType = PropertyFeatureItem[] | undefined;

export type Travel = {
    address: string;
    distanceM: number;
    timeS: number;
    mode: TravelModeType;
};

type LngLat = { lat: number; lng: number };
export type Place = { coordinates: LngLat };

export type weatherData = 'temp' | 'precip' | 'snow' | 'uv' | 'humidity';
