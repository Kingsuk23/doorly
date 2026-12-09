'use server';

import { count, eq, sql, and } from 'drizzle-orm';
import { headers } from 'next/headers';

import { db } from '@/db';
import { handleError } from '@/lib/api/response';
import { AppError, ok } from '@/lib/api/result';
import { auth } from '@/lib/auth/auth';
import {
    listingFilterParamsInputs,
    listingFilterParamsSchemas,
} from '../../listings/schemas/zod-listings-schema';
import { LIMIT } from '../constants/listing-search';
import { validateFilterRanges } from '../services/listing-search-validation';
import {
    buildListingWhere,
    buildPropertyConditions,
} from '../services/listing-search-filters';
import { listing } from '@/db/schemas/listing-db-schema';
import { propertyType } from '@/db/schemas/property-type-db-schema';
import { property } from '@/db/schemas/property-db-schema';
import { media } from '@/db/schemas/media-db-schema';
import { address } from '@/db/schemas/address-db-schema';
import { city, country, state } from '@/db/schemas/location-db-schema';
import { ORDER_BY } from '../services/listing-search-sort';
import { favorite } from '@/db/schemas/favorite-db-schema';
import { checkLimiter } from '@/lib/check-limiter.';
import { connection } from 'next/server';

export const getListing = async (
    data: listingFilterParamsInputs,
    location: string,
) => {
    try {
        const { success } = await checkLimiter('getListings');

        if (!success) {
            throw new AppError(
                'RATE_LIMITED',
                `Too many attempts. Try again rater.`,
            );
        }

        if (!location) {
            throw new AppError(
                'BAD_REQUEST',
                'Location need to perform this action',
            );
        }

        const params = listingFilterParamsSchemas.parse(data);
        validateFilterRanges(params);

        const session = await auth.api.getSession({ headers: await headers() });
        const userId = session?.user.id;

        const propertyConditions = buildPropertyConditions(params);
        const where = buildListingWhere(params, location);

        const propertyTypeCondition = and(
            eq(propertyType.id, property.propertyTypeId),
            params.property_type
                ? eq(propertyType.slug, params.property_type)
                : undefined,
        );

        const listingsQuery = db
            .select({
                id: listing.id,
                createdAt: listing.createdAt,
                price: listing.price,
                title: listing.title,
                imageUrl: media.url,
                bedrooms: property.bedrooms,
                bathrooms: property.bathrooms,
                areaSize: property.livingAreaSqft,
                address: address.streetLine1,
                city: city.name,
                likedId: favorite.id,
                propertyId: property.id,
                lat: address.latitude,
                lng: address.longitude,
            })
            .from(listing)
            .innerJoin(property, propertyConditions)
            .innerJoin(propertyType, propertyTypeCondition)
            .leftJoin(address, eq(address.id, property.addressId))
            .leftJoin(city, eq(city.id, address.cityId))
            .leftJoin(state, eq(state.id, city.stateId))
            .leftJoin(country, eq(country.id, state.countryId))
            .leftJoin(
                favorite,
                and(
                    eq(favorite.propertyId, property.id),
                    userId ? eq(favorite.userId, userId) : sql`false`,
                ),
            )
            .leftJoin(
                media,
                and(
                    eq(media.propertyId, property.id),
                    eq(media.listingId, listing.id),
                    eq(media.isPrimary, true),
                ),
            )
            .where(where)
            .orderBy(...ORDER_BY[params.sort])
            .limit(LIMIT)
            .offset((params.page - 1) * LIMIT);

        const totalQuery = db
            .select({ count: count() })
            .from(listing)
            .innerJoin(property, propertyConditions)
            .innerJoin(propertyType, propertyTypeCondition)
            .leftJoin(address, eq(address.id, property.addressId))
            .leftJoin(city, eq(city.id, address.cityId))
            .leftJoin(state, eq(state.id, city.stateId))
            .leftJoin(country, eq(country.id, state.countryId))
            .where(where);

        const [items, [{ count: total }]] = await Promise.all([
            listingsQuery,
            totalQuery,
        ]);

        return ok({ items, total });
    } catch (error) {
        return handleError(error);
    }
};
