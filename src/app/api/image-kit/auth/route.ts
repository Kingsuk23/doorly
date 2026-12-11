import { getUploadAuthParams } from '@imagekit/next/server';

import { handleError, respond } from '@/lib/api/response';
import { AppError, ok } from '@/lib/api/result';
import { requireSession } from '@/lib/auth/require-session';
import { checkLimiter } from '@/lib/check-limiter';

export async function GET() {
    try {
        const { success } = await checkLimiter('imageKit');

        if (!success) {
            throw new AppError(
                'RATE_LIMITED',
                'Too many request. Try again later',
            );
        }
        await requireSession();

        const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
        const publicKey = process.env.IMAGEKIT_PUBLIC_KEY;
        if (!privateKey || !publicKey) {
            throw new AppError(
                'INTERNAL_ERROR',
                'Image upload is not configured',
            );
        }

        const { token, expire, signature } = getUploadAuthParams({
            privateKey,
            publicKey,
        });

        return respond(ok({ token, expire, signature, publicKey }));
    } catch (error) {
        return respond(handleError(error));
    }
}
