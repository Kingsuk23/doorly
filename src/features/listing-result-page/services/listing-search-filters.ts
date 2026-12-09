import { and, eq, gte, ilike, isNull, lte, or } from 'drizzle-orm';
import { listing } from '@/db/schemas/listing-db-schema';
import { property } from '@/db/schemas/property-db-schema';
import { address } from '@/db/schemas/address-db-schema';
import { city, country, state } from '@/db/schemas/location-db-schema';
import { buildFeatureFilter } from './feature-filter';
import { listingFilterParamsSchemas } from '@/features/listings/schemas/zod-listings-schema';

type Params = ReturnType<typeof listingFilterParamsSchemas.parse>;

export function buildPropertyConditions(p: Params) {
    const currentYear = new Date().getFullYear();

    return and(
        eq(property.id, listing.propertyId),
        gte(property.bedrooms, p.bedrooms),
        gte(property.bathrooms, String(p.bathrooms)),
        p.min_living_area
            ? gte(property.livingAreaSqft, String(p.min_living_area))
            : undefined,
        p.max_living_area
            ? lte(property.livingAreaSqft, String(p.max_living_area))
            : undefined,
        p.min_lot_size
            ? gte(property.lotSizeSqft, String(p.min_lot_size))
            : undefined,
        p.max_lot_size
            ? lte(property.lotSizeSqft, String(p.max_lot_size))
            : undefined,
        p.min_home_age
            ? gte(property.yearBuilt, currentYear - p.min_home_age)
            : undefined,
        p.max_home_age
            ? lte(property.yearBuilt, currentYear - p.max_home_age)
            : undefined,
        gte(property.garageSpaces, p.garage),
        p.stories === 1
            ? eq(property.floors, p.stories)
            : gte(property.floors, p.stories),
        buildFeatureFilter('interior', p.interiors),
        buildFeatureFilter('exterior', p.exteriors),
        buildFeatureFilter('views', p.views),
    );
}

export function buildListingWhere(p: Params, location: string) {
    const now = new Date();
    const pattern = `%${location.trim()}%`;

    return and(
        eq(listing.status, 'active'),
        lte(listing.listed_at, now),
        or(isNull(listing.expires_at), gte(listing.expires_at, now)),
        lte(listing.price, String(p.max_price)),
        gte(listing.price, String(p.min_price)),
        eq(listing.listing_type, p.listing_type),
        p.day_on_platform && p.day_on_platform > 0
            ? gte(
                  listing.listed_at,
                  new Date(Date.now() - p.day_on_platform * 86_400_000),
              )
            : undefined,
        or(
            ilike(address.streetLine1, pattern),
            ilike(city.name, pattern),
            ilike(state.name, pattern),
            ilike(country.name, pattern),
        ),
    );
}
