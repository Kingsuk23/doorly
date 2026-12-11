'use server';

import { handleError } from '@/lib/api/response';
import { partialRequestShowingFormInput } from '../schemas/request-showing-zod-schema';
import { checkLimiter } from '@/lib/check-limiter';
import { AppError, ok } from '@/lib/api/result';
import { db } from '@/db';
import { tour } from '@/db/schemas/tour-db-schema';
import { requireSession } from '@/lib/auth/require-session';
import { and, eq } from 'drizzle-orm';
import { randomUUID } from 'node:crypto';

export const bookTour = async ({
    name,
    phone,
    date,
    endTime,
    note,
    startTime,
    agentId,
    propertyId,
    tourId,
    tourType,
}: partialRequestShowingFormInput & {
    startTime?: string;
    endTime?: string;
    date?: string;
    agentId: string;
    propertyId: string;
    tourId?: string;
    tourType?: 'in-person' | 'virtual';
}) => {
    try {
        const { success } = await checkLimiter('tourBook');

        if (!success) {
            throw new AppError(
                'RATE_LIMITED',
                'Too many request. Try again later',
            );
        }

        if (!propertyId || !agentId) {
            throw new AppError('BAD_REQUEST', 'Required parameter missing');
        }

        const { user } = await requireSession();

        if (tourId) {
            const [updatedTour] = await db
                .update(tour)
                .set({
                    name,
                    phone,
                    date,
                    endTime,
                    note,
                    startTime,
                    tour_type: tourType,
                    virtual_link:
                        tourType === 'virtual'
                            ? `https://meet.jit.si/tour-${randomUUID()}`
                            : tourType,
                })
                .where(
                    and(
                        eq(tour.agentUserId, agentId),
                        eq(tour.propertyId, propertyId),
                        eq(tour.userId, user.id),
                        eq(tour.id, tourId),
                    ),
                )
                .returning({ id: tour.id });

            return ok(updatedTour);
        }

        const [tourBooked] = await db
            .insert(tour)
            .values({
                agentUserId: agentId,
                propertyId,
                userId: user.id,
                date,
                startTime,
                endTime,
                note,
                phone,
                name,
                tour_type: tourType,
                virtual_link:
                    tourType === 'virtual'
                        ? `https://meet.jit.si/tour-${randomUUID()}`
                        : tourType,
            })
            .returning({ id: tour.id });

        return ok(tourBooked);
    } catch (error) {
        return handleError(error);
    }
};

export const deleteTour = async ({
    agentId,
    propertyId,
    tourId,
}: {
    tourId: string;
    agentId: string;
    propertyId: string;
}) => {
    try {
        const { success } = await checkLimiter('bookDelete');

        if (!success) {
            throw new AppError(
                'RATE_LIMITED',
                'Too many request. Try again later',
            );
        }

        if (!propertyId || !agentId || !tourId) {
            throw new AppError('BAD_REQUEST', 'Required parameter missing');
        }

        const { user } = await requireSession();

        const [deleteTour] = await db
            .delete(tour)
            .where(
                and(
                    eq(tour.agentUserId, agentId),
                    eq(tour.propertyId, propertyId),
                    eq(tour.userId, user.id),
                    eq(tour.id, tourId),
                ),
            )
            .returning({ id: tour.id });

        return ok(deleteTour);
    } catch (error) {
        return handleError(error);
    }
};
