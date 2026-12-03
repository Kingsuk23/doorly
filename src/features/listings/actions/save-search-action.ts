'use server';

import { db } from '@/db';
import { saveSearch } from '@/db/schemas/save-search-db-schema';
import { handleError } from '@/lib/api/response';
import { AppError, ok } from '@/lib/api/result';
import { requireSession } from '@/lib/auth/require-session';

export const createSaveSearch = async (url: string | undefined) => {
    try {
        if (!url) throw new AppError('NOT_FOUND', 'Save url is not found');

        const session = await requireSession();

        const [create] = await db
            .insert(saveSearch)
            .values({
                userId: session.user.id,
                url,
            })
            .returning({ id: saveSearch.id });

        return ok(create);
    } catch (error) {
        return handleError(error);
    }
};
