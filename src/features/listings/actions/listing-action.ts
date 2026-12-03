'use server';

import { db } from '@/db';
import { listing } from '@/db/schemas/listing-db-schema';
import { handleError } from '@/lib/api/response';
import { AppError, ok } from '@/lib/api/result';
import { requireSession } from '@/lib/auth/require-session';
import {
    and,
    asc,
    count,
    desc,
    eq,
    gte,
    ilike,
    inArray,
    isNull,
    lte,
    or,
    SQL,
    sql,
} from 'drizzle-orm';
import {
    listingFilterParamsInputs,
    listingFilterParamsSchemas,
    partialListingFormInput,
    partialListingFormSchema,
} from '../schemas/zod-listings-schema';
import { listingStepProgress } from '@/db/schemas/listing-step-progress-db-schema';
import { listingFormStepId } from '../constants/listing-forms-steps';
import { propertyMember } from '@/db/schemas/property-member-db-schema';
import { property } from '@/db/schemas/property-db-schema';
import { address } from '@/db/schemas/address-db-schema';
import { city, country, state } from '@/db/schemas/location-db-schema';
import { media } from '@/db/schemas/media-db-schema';
import { favorite } from '@/db/schemas/favorite-db-schema';
import { auth } from '@/lib/auth/auth';
import { headers } from 'next/headers';
import { SortValue } from '../constants/sort';
import { propertyType } from '@/db/schemas/property-type-db-schema';
import { id } from 'date-fns/locale';
import { propertyFeature } from '@/db/schemas/property-features-db-schema';
import { feature } from '@/db/schemas/feature-db-schema';
import { featureCategory } from '@/db/schemas/feature-category-db-schema';

const LIMIT = 18;
const now = new Date();

export const getListingByAgentUserId = async () => {
    try {
        const session = await requireSession();

        if (session.user.role !== 'agent') {
            throw new AppError(
                'FORBIDDEN',
                'Only agents can perform this action.',
            );
        }

        const foundAgent = await db.query.agent.findFirst({
            where: { userId: session.user.id },
        });

        if (!foundAgent) {
            throw new AppError(
                'NOT_FOUND',
                'Agent profile not found for this account.',
            );
        }

        const listings = await db.query.propertyMember.findMany({
            where: {
                userId: foundAgent.userId,
                role: 'agent',
            },
            with: {
                property: {
                    with: {
                        listing: {
                            with: {
                                listingStepProgress: true,
                                featuredListing: true,
                            },
                        },
                    },
                },
            },
        });

        const listingData = listings.flatMap((r) => r.property?.listing ?? []);

        return ok(listingData);
    } catch (error) {
        return handleError(error);
    }
};

export const deleteListingById = async ({
    id,
    propertyId,
}: {
    id: string;
    propertyId: string;
}) => {
    try {
        if (!id) throw new AppError('BAD_REQUEST', 'Listing id not found');

        const session = await requireSession();

        const agent = await db.query.agent.findFirst({
            where: { userId: session.user.id },
        });

        if (!agent)
            throw new AppError(
                'UNAUTHORIZED',
                'Your not allowed to perform this action',
            );

        const [deleteListing] = await db.transaction(async (tx) => {
            await tx
                .delete(propertyMember)
                .where(
                    and(
                        eq(propertyMember.propertyId, propertyId),
                        eq(propertyMember.userId, agent.userId),
                    ),
                );
            return await tx
                .delete(listing)
                .where(and(eq(listing.agentId, agent.id), eq(listing.id, id)))
                .returning({ id: listing.id });
        });

        return ok(deleteListing);
    } catch (error) {
        return handleError(error);
    }
};

export const getListingById = async (id: string) => {
    try {
        if (!id) throw new AppError('BAD_REQUEST', 'Listing id not found');

        const foundListing = await db.query.listing.findFirst({
            where: { id },
            with: {
                property: {
                    columns: { livingAreaSqft: true, lotSizeSqft: true },
                },
            },
        });

        return ok(foundListing);
    } catch (error) {
        return handleError(error);
    }
};

export const updateListing = async ({
    listingId,
    stepId,
    body,
}: {
    body: partialListingFormInput;
    listingId: string;
    stepId: listingFormStepId;
}) => {
    try {
        if (!listingId || !stepId)
            throw new AppError('BAD_REQUEST', 'Listing id or step not found');

        const { price, price_per_sqft, ...rest } =
            partialListingFormSchema.parse(body);

        const update = await db.transaction(async (tx) => {
            const [updataListing] = await tx
                .update(listing)
                .set({
                    ...rest,
                    ...(price !== undefined && { price: String(price) }),
                    ...(price_per_sqft !== undefined && {
                        price_per_sqft: String(price_per_sqft),
                    }),
                })
                .where(eq(listing.id, listingId))
                .returning({ id: listing.id });

            await tx
                .update(listingStepProgress)
                .set({ stepId })
                .where(eq(listingStepProgress.listingId, listingId));

            return updataListing;
        });

        return ok(update);
    } catch (error) {
        return handleError(error);
    }
};

export const getListing = async (
    data: listingFilterParamsInputs,
    location: string,
) => {
    try {
        if (!location) {
            throw new AppError(
                'BAD_REQUEST',
                'Location need to perform this action',
            );
        }
        const {
            page,
            property_type,
            sort,
            bathrooms,
            bedrooms,
            day_on_platform,
            exteriors,
            garage,
            interiors,
            listing_type,
            max_home_age,
            max_living_area,
            max_lot_size,
            max_price,
            min_home_age,
            min_living_area,
            min_lot_size,
            min_price,
            stories,
            views,
        } = listingFilterParamsSchemas.parse(data);

        if (
            min_price !== null &&
            max_price !== null &&
            min_price > 0 &&
            max_price > 0 &&
            min_price > max_price
        ) {
            throw new AppError(
                'BAD_REQUEST',
                'Min price cannot be greater than max price',
            );
        }

        if (
            min_living_area !== null &&
            max_living_area !== null &&
            min_living_area > 0 &&
            max_living_area > 0 &&
            min_living_area > max_living_area
        ) {
            throw new AppError(
                'BAD_REQUEST',
                'Min living area cannot be greater than max living area',
            );
        }

        if (
            min_lot_size !== null &&
            max_lot_size !== null &&
            min_lot_size > 0 &&
            max_lot_size > 0 &&
            min_lot_size > max_lot_size
        ) {
            throw new AppError(
                'BAD_REQUEST',
                'Min lot size cannot be greater than max lot size',
            );
        }
        if (
            min_home_age !== null &&
            max_home_age !== null &&
            min_home_age > 0 &&
            max_home_age > 0 &&
            min_home_age > max_home_age
        ) {
            throw new AppError(
                'BAD_REQUEST',
                'Min home age cannot be greater than max home age',
            );
        }

        const pattern = `%${location.trim()}%`;

        const locationFilter = location
            ? or(
                  ilike(address.streetLine1, pattern),
                  ilike(city.name, pattern),
                  ilike(state.name, pattern),
                  ilike(country.name, pattern),
              )
            : undefined;

        const ORDER_BY = {
            newest: [desc(listing.createdAt), desc(listing.id)],
            oldest: [asc(listing.createdAt), asc(listing.id)],
            price_asc: [asc(listing.price), asc(listing.id)],
            price_desc: [desc(listing.price), desc(listing.id)],
            bedrooms_desc: [desc(property.bedrooms), desc(listing.id)],
            area_desc: [desc(property.livingAreaSqft), desc(listing.id)],
        } satisfies Record<SortValue, SQL[]>;

        const session = await auth.api.getSession({
            headers: await headers(),
        });
        const userId = session?.user.id;

        const propertyTypeFilter = property_type
            ? eq(propertyType.slug, property_type)
            : undefined;

        const dayFilter =
            day_on_platform && day_on_platform > 0
                ? gte(
                      listing.listed_at,
                      new Date(
                          Date.now() - day_on_platform * 24 * 60 * 60 * 1000,
                      ),
                  )
                : undefined;

        const minLivingArea = min_living_area
            ? gte(property.livingAreaSqft, String(min_living_area))
            : undefined;

        const maxLivingArea = max_living_area
            ? lte(property.livingAreaSqft, String(max_living_area))
            : undefined;

        const minLotSize = min_lot_size
            ? gte(property.lotSizeSqft, String(min_lot_size))
            : undefined;

        const maxLotSize = max_lot_size
            ? lte(property.lotSizeSqft, String(max_lot_size))
            : undefined;

        const currentYear = new Date().getFullYear();

        const minHomeAge = min_home_age
            ? gte(property.yearBuilt, currentYear - min_home_age)
            : undefined;
        const maxHomeAge = max_home_age
            ? lte(property.yearBuilt, currentYear - max_home_age)
            : undefined;

        const floorFilter =
            stories === 1
                ? eq(property.floors, stories)
                : gte(property.floors, stories);

        const interiorFilters = interiors.length
            ? inArray(
                  property.id,
                  db
                      .select({ id: propertyFeature.propertyId })
                      .from(propertyFeature)
                      .innerJoin(
                          feature,
                          eq(feature.id, propertyFeature.featureId),
                      )
                      .innerJoin(
                          featureCategory,
                          and(
                              eq(featureCategory.id, feature.categoryId),
                              eq(featureCategory.slug, 'interior'),
                          ),
                      )
                      .where(
                          and(
                              inArray(feature.slug, interiors),
                              eq(feature.isActive, true),
                          ),
                      )
                      .groupBy(propertyFeature.propertyId)
                      .having(
                          sql`count(distinct ${feature.id}) = ${interiors.length}`,
                      ),
              )
            : undefined;

        const exteriorFilters = exteriors.length
            ? inArray(
                  property.id,
                  db
                      .select({ id: propertyFeature.propertyId })
                      .from(propertyFeature)
                      .innerJoin(
                          feature,
                          eq(feature.id, propertyFeature.featureId),
                      )
                      .innerJoin(
                          featureCategory,
                          and(
                              eq(featureCategory.id, feature.categoryId),
                              eq(featureCategory.slug, 'exterior'),
                          ),
                      )
                      .where(
                          and(
                              inArray(feature.slug, exteriors),
                              eq(feature.isActive, true),
                          ),
                      )
                      .groupBy(propertyFeature.propertyId)
                      .having(
                          sql`count(distinct ${feature.id}) = ${exteriors.length}`,
                      ),
              )
            : undefined;

        const viewsFilters = views.length
            ? inArray(
                  property.id,
                  db
                      .select({ id: propertyFeature.propertyId })
                      .from(propertyFeature)
                      .innerJoin(
                          feature,
                          eq(feature.id, propertyFeature.featureId),
                      )
                      .innerJoin(
                          featureCategory,
                          and(
                              eq(featureCategory.id, feature.categoryId),
                              eq(featureCategory.slug, 'views'),
                          ),
                      )
                      .where(
                          and(
                              inArray(feature.slug, views),
                              eq(feature.isActive, true),
                          ),
                      )
                      .groupBy(propertyFeature.propertyId)
                      .having(
                          sql`count(distinct ${feature.id}) = ${views.length}`,
                      ),
              )
            : undefined;

        const activeFilter = and(
            eq(listing.status, 'active'),
            lte(listing.listed_at, now),
            or(isNull(listing.expires_at), gte(listing.expires_at, now)),
            lte(listing.price, String(max_price)),
            gte(listing.price, String(min_price)),
            eq(listing.listing_type, listing_type),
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
            .innerJoin(
                property,
                and(
                    eq(property.id, listing.propertyId),
                    gte(property.bedrooms, bedrooms),
                    gte(property.bathrooms, String(bathrooms)),
                    minLivingArea,
                    maxLivingArea,
                    minLotSize,
                    maxLotSize,
                    minHomeAge,
                    maxHomeAge,
                    gte(property.garageSpaces, garage),
                    floorFilter,
                    interiorFilters,
                    exteriorFilters,
                    viewsFilters,
                ),
            )
            .innerJoin(
                propertyType,
                and(
                    eq(propertyType.id, property.propertyTypeId),
                    propertyTypeFilter,
                ),
            )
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
            .where(and(activeFilter, dayFilter, locationFilter))
            .orderBy(...ORDER_BY[sort])
            .limit(LIMIT)
            .offset((page - 1) * LIMIT);

        const totalQuery = db

            .select({ count: count() })
            .from(listing)
            .innerJoin(
                property,
                and(
                    eq(property.id, listing.propertyId),
                    gte(property.bedrooms, bedrooms),
                    gte(property.bathrooms, String(bathrooms)),
                    minLivingArea,
                    maxLivingArea,
                    minLotSize,
                    maxLotSize,
                    minHomeAge,
                    maxHomeAge,
                    gte(property.garageSpaces, garage),
                    floorFilter,
                    interiorFilters,
                    exteriorFilters,
                    viewsFilters,
                ),
            )
            .innerJoin(
                propertyType,
                and(
                    eq(propertyType.id, property.propertyTypeId),
                    propertyTypeFilter,
                ),
            )
            .leftJoin(address, eq(address.id, property.addressId))
            .leftJoin(city, eq(city.id, address.cityId))
            .leftJoin(state, eq(state.id, city.stateId))
            .leftJoin(country, eq(country.id, state.countryId))
            .where(and(activeFilter, dayFilter, locationFilter));

        const [items, [{ count: total }]] = await Promise.all([
            listingsQuery,
            totalQuery,
        ]);

        return ok({
            items,
            total,
        });
    } catch (error) {
        return handleError(error);
    }
};
