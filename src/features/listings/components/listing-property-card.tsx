'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/components/ui/toast';
import { useAuthModal } from '@/features/auth/stores/auth-modal-states';
import { authClient } from '@/lib/auth/auth-client';
import { moneyFormatter } from '@/lib/money-formater';
import { Heart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useOptimistic, useTransition } from 'react';
import { LikeProperty, RemoveLikeProperty } from '../actions/favorites-actions';

interface cardData {
    id: string | null;
    city: string | null;
    price: string | null;
    title: string | null;
    address: string | null;
    imageUrl: string | null;
    bedrooms: number | null;
    bathrooms: string | null;
    areaSize: string | null;
    likedId: string | null;
    propertyId: string | null;
    onHover?: (id: string | null) => void;
}

const ListingPropertyCard = ({
    address,
    areaSize,
    bathrooms,
    bedrooms,
    city,
    imageUrl,
    price,
    title,
    id,
    likedId,
    propertyId,
    onHover,
}: cardData) => {
    const [isPending, startTransition] = useTransition();
    const [optimisticLike, setOptimisticLike] = useOptimistic(Boolean(likedId));
    const { open } = useAuthModal();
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
                toast.add({
                    type: 'error',
                    description: 'Something went wrong',
                });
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
        <Card
            className="p-2 gap-2 group relative"
            onMouseEnter={() => onHover?.(id)}
            onMouseLeave={() => onHover?.(null)}
            onFocus={() => onHover?.(id)}
            onBlur={() => onHover?.(null)}
        >
            <Link href={`/listings/${propertyId}`}>
                <CardHeader className="relative aspect-video w-full overflow-hidden rounded-lg">
                    <Image
                        src={imageUrl ?? ''}
                        alt={title ?? ''}
                        fill
                        className="object-cover group-hover:scale-105 transition-all duration-300"
                    />
                </CardHeader>
                <CardContent className="p-0 space-y-1">
                    <CardTitle className="font-semibold text-lg text-black truncate line-clamp-1 max-w-90">
                        {title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground truncate line-clamp-1 max-w-90">
                        {address},{city}
                    </p>
                    <p className="text-sm text-muted-foreground">
                        {areaSize} sq.ft · {bedrooms}
                        bed · {bathrooms} bath
                    </p>

                    <p className="font-semibold text-base">
                        {moneyFormatter.format(Number(price))}
                    </p>
                </CardContent>
            </Link>
            <Button
                className="absolute right-4 top-4 rounded-full "
                onClick={handleLike}
                aria-label={
                    optimisticLike
                        ? 'Remove from favorites'
                        : 'Add to favorites'
                }
                size="icon-lg"
                type="button"
            >
                <Heart
                    className={
                        optimisticLike
                            ? 'fill-red-500 stroke-red-500'
                            : 'fill-none'
                    }
                />
            </Button>
        </Card>
    );
};

export default ListingPropertyCard;
