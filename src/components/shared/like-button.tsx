'use client';

import { useCallback, useOptimistic, useTransition } from 'react';
import { Heart } from 'lucide-react';

import { useAuthModal } from '@/features/auth/stores/auth-modal-states';
import { authClient } from '@/lib/auth/auth-client';
import { Button } from '../ui/button';
import {
    LikeProperty,
    RemoveLikeProperty,
} from '@/features/listings/actions/favorites-actions';
import toast from 'react-hot-toast';
import { cn } from 'cn';

interface LikeButtonProps {
    likedId: string | null;
    propertyId: string | null;
    className?: string;
}

const LikeButton = ({ propertyId, likedId, className }: LikeButtonProps) => {
    const [isPending, startTransition] = useTransition();
    const [optimisticLike, setOptimisticLike] = useOptimistic(Boolean(likedId));
    const open = useAuthModal((s) => s.open);
    const { data: session } = authClient.useSession();

    const handleLike = useCallback(() => {
        if (isPending) return;

        if (!session) {
            open('sign-in');
            return;
        }
        const nextLiked = !optimisticLike;
        startTransition(async () => {
            setOptimisticLike(nextLiked);
            try {
                if (nextLiked) {
                    await LikeProperty(propertyId);
                } else {
                    await RemoveLikeProperty(propertyId);
                }
            } catch {
                toast.error('Something went wrong');
            }
        });
    }, [
        isPending,
        open,
        optimisticLike,
        propertyId,
        session,
        setOptimisticLike,
    ]);

    return (
        <Button
            className={cn('absolute right-4 top-4 rounded-full ', className)}
            onClick={handleLike}
            aria-label={
                optimisticLike ? 'Remove from favorites' : 'Add to favorites'
            }
            size="icon-lg"
            type="button"
        >
            <Heart
                className={
                    optimisticLike ? 'fill-red-500 stroke-red-500' : 'fill-none'
                }
            />
        </Button>
    );
};

export default LikeButton;
