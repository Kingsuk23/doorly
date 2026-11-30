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
    isNull,
    lte,
    or,
    SQL,
    sql,
} from 'drizzle-orm';
import {
    partialListingFormInput,
    partialListingFormSchema,
} from '../schemas/zod-listings-schema';
import { listingStepProgress } from '@/db/schemas/listing-step-progress-db-schema';
import { listingFormStepId } from '../constants/listing-forms-steps';
import { propertyMember } from '@/db/schemas/property-member-db-schema';
import { property } from '@/db/schemas/property-db-schema';
import { address } from '@/db/schemas/address-db-schema';
import { city } from '@/db/schemas/location-db-schema';
import { media } from '@/db/schemas/media-db-schema';
import { favorite } from '@/db/schemas/favorite-db-schema';
import { auth } from '@/lib/auth/auth';
import { headers } from 'next/headers';
import { SortValue } from '../constants/sort';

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

export const getListing = async (page: number, sort: SortValue) => {
    try {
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

        const activeFilter = and(
            eq(listing.status, 'active'),
            lte(listing.listed_at, now),
            or(isNull(listing.expires_at), gte(listing.expires_at, now)),
        );

        const listingsQuery = db
            .select({
                id: listing.id,
                createdAt: listing.createdAt,
                price: listing.price,
                title: listing.title,
                imageUrl: media.url,
                bedrooms: property.bedrooms,
                bathrooms: property.bedrooms,
                areaSize: property.livingAreaSqft,
                address: address.streetLine1,
                city: city.name,
                likedId: favorite.id,
                propertyId: property.id,
                lat: address.latitude,
                lng: address.longitude,
            })
            .from(listing)
            .innerJoin(property, eq(property.id, listing.propertyId))
            .leftJoin(address, eq(address.id, property.addressId))
            .leftJoin(city, eq(city.id, address.cityId))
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
            .where(activeFilter)
            .orderBy(...ORDER_BY[sort])
            .limit(LIMIT)
            .offset((page - 1) * LIMIT);

        const totalQuery = db
            .select({ count: count() })
            .from(listing)
            .where(activeFilter);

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
