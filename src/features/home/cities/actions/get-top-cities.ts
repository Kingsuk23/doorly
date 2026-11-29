'use server';

import { db } from '@/db';
import { address } from '@/db/schemas/address-db-schema';
import { listing } from '@/db/schemas/listing-db-schema';
import { city } from '@/db/schemas/location-db-schema';
import { media } from '@/db/schemas/media-db-schema';
import { property } from '@/db/schemas/property-db-schema';
import { and, desc, eq, isNull, sql } from 'drizzle-orm';

export const getTopCities = async (limit = 8) => {
    return db
        .select({
            id: city.id,
            name: city.name,
            count: sql<number>`count(distinct ${listing.id})::int`,
            image: sql<string | null>`max(${media.url})`,
        })
        .from(listing)
        .innerJoin(property, eq(property.id, listing.propertyId))
        .innerJoin(address, eq(address.id, property.addressId))
        .innerJoin(city, eq(city.id, address.cityId))
        .leftJoin(
            media,
            and(
                eq(media.listingId, listing.id),
                eq(media.isPrimary, true),
                isNull(media.deletedAt),
            ),
        )
        .where(eq(listing.status, 'active'))
        .groupBy(city.id, city.name)
        .orderBy(desc(sql`count(distinct ${listing.id})`))
        .limit(limit);
};
