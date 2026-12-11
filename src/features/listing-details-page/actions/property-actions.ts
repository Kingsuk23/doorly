'use server';

import { headers } from 'next/headers';

import { checkLimiter } from '@/lib/check-limiter';
import { handleError } from '@/lib/api/response';
import { AppError, ok } from '@/lib/api/result';
import { auth } from '@/lib/auth/auth';
import { db } from '@/db';

export const getPropertyById = async (id: string) => {
    try {
        const { success } = await checkLimiter('getPropertyById');

        if (!success) {
            throw new AppError(
                'RATE_LIMITED',
                'Too Many request. Try again later',
            );
        }

        if (!id) throw new AppError('BAD_REQUEST', 'Id not found');

        const session = await auth.api.getSession({
            headers: await headers(),
        });

        const userId = session?.user.id;

        const foundProperty = await db.query.property.findFirst({
            where: { id },
            with: {
                tour: {
                    where: { isCancelled: true },
                    columns: { startTime: true, date: true },
                },
                media: true,
                listing: { with: { openHouse: true } },
                address: {
                    with: {
                        city: { with: { state: true } },
                        postalCode: true,
                    },
                },
                propertyMember: {
                    where: { role: 'agent' },
                    limit: 1,
                    with: {
                        user: { with: { agent: { with: { broker: true } } } },
                    },
                },
                saleHistory: true,
                taxHistory: true,
                propertyFeatures: {
                    with: { feature: { with: { category: true } } },
                },
                propertyType: true,
                ...(userId && {
                    favorite: { where: { userId } },
                }),
            },
        });

        return ok(foundProperty);
    } catch (error) {
        return handleError(error);
    }
};
