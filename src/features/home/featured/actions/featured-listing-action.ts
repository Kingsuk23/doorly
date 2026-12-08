'use server';

import { and, eq, gte, lte } from 'drizzle-orm';

import { db } from '@/db';
import { address } from '@/db/schemas/address-db-schema';
import { featuredListing } from '@/db/schemas/featured-listing-db-schema';
import { listing } from '@/db/schemas/listing-db-schema';
import { city } from '@/db/schemas/location-db-schema';
import { media } from '@/db/schemas/media-db-schema';
import { property } from '@/db/schemas/property-db-schema';
import { handleError } from '@/lib/api/response';
import { AppError, ok } from '@/lib/api/result';
import { checkLimiter } from '@/lib/check-limiter.';
import { redisCache } from '@/lib/redis-cache';
import { featuredListingCacheKey } from '@/lib/cache-keys';

export const getFeaturedListing = async () => {
    try {
        const { success, retryAfter } = await checkLimiter('featureListings');

        if (!success) {
            throw new AppError(
                'RATE_LIMITED',
                `Too many attempts. Try again in ${retryAfter}s.`,
            );
        }

        const now = new Date();

        const listings = await redisCache(
            featuredListingCacheKey.getFeaturedListingCache,
            86400,
            () =>
                db
                    .select({
                        id: property.id,
                        street_address: address.streetLine1,
                        city: city.name,
                        price: listing.price,
                        title: listing.title,
                        bedrooms: property.bedrooms,
                        bathrooms: property.bathrooms,
                        areaSize: property.livingAreaSqft,
                        thumbnail: media.thumbnailUrl,
                    })
                    .from(featuredListing)
                    .innerJoin(
                        listing,
                        eq(listing.id, featuredListing.listingId),
                    )
                    .innerJoin(property, eq(property.id, listing.propertyId))
                    .leftJoin(address, eq(address.id, property.addressId))
                    .leftJoin(city, eq(city.id, address.cityId))
                    .leftJoin(
                        media,
                        and(
                            eq(media.propertyId, property.id),
                            eq(media.listingId, listing.id),
                            eq(media.isPrimary, true),
                        ),
                    )
                    .where(
                        and(
                            lte(featuredListing.start_date, now),
                            gte(featuredListing.end_date, now),
                            eq(listing.status, 'active'),
                        ),
                    ),
        );

        return ok(listings);
    } catch (error) {
        return handleError(error);
    }
};
