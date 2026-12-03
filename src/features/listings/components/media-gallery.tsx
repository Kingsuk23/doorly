'use client';

import type { mediaTableType } from '@/db/schemas/media-db-schema';
import { Heart, Share } from 'lucide-react';
import Image from 'next/image';
import { useCallback, useOptimistic, useState, useTransition } from 'react';
import MediaModal from './media-modal';
import { toast } from '@/components/ui/toast';
import { LikeProperty, RemoveLikeProperty } from '../actions/favorites-actions';
import { useAuthModal } from '@/features/auth/stores/auth-modal-states';
import { authClient } from '@/lib/auth/auth-client';
import ShareModal from './modal/share-modal';

interface MediaGalleryProps {
    medias: mediaTableType[] | undefined;
    title?: string;
    propertyId: string;
    likedId?: string;
}

const MediaGallery = ({
    medias,
    title = 'Property',
    propertyId,
    likedId,
}: MediaGalleryProps) => {
    const [openMediaModal, setOpenMediaModal] = useState(false);
    const [openShareModal, setOpenShareModal] = useState(false);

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

    if (!medias?.length) {
        return (
            <div className="mt-6 flex aspect-596/350 w-full items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground">
                No photos available
            </div>
        );
    }

    const [main, ...rest] = medias;
    const thumbnails = rest.slice(0, 4);

    return (
        <div className="relative mt-6">
            <button
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full"
                onClick={() => setOpenMediaModal(true)}
            >
                <div className="relative aspect-596/350 w-full">
                    <Image
                        src={main.url}
                        alt={main.title || title}
                        fill
                        className="rounded-lg object-cover"
                        sizes="(max-width: 640px) 100vw, 50vw"
                        priority
                    />
                </div>

                {thumbnails.length > 0 && (
                    <div className="hidden grid-cols-2 gap-4 sm:grid">
                        {thumbnails.map((media) => (
                            <div
                                key={media.id}
                                className="relative aspect-290/167 w-full"
                            >
                                <Image
                                    src={media.url}
                                    alt={media.title || title}
                                    fill
                                    className="rounded-lg object-cover"
                                    sizes="25vw"
                                />
                            </div>
                        ))}
                    </div>
                )}
            </button>
            <div className="absolute bottom-2 text-white right-2 rounded-full bg-black/80 px-3 py-2 text-xs text-text-inverted">
                {medias.length} {medias.length === 1 ? 'photo' : 'photos'}
            </div>

            <div className="absolute right-2 top-2 flex gap-x-2">
                <button
                    type="button"
                    aria-label="Share"
                    className="cursor-pointer rounded-full bg-white p-2"
                    onClick={() => setOpenShareModal(true)}
                >
                    <Share className="text-text-default" size={16} />
                </button>
                <button
                    type="button"
                    aria-label="Save to favorites"
                    className="cursor-pointer rounded-full bg-white p-2"
                    onClick={handleLike}
                >
                    <Heart
                        className={
                            optimisticLike
                                ? 'fill-red-500 stroke-red-500'
                                : 'fill-none text-primary'
                        }
                        size={16}
                    />
                </button>
            </div>
            {openMediaModal && (
                <MediaModal
                    open={openMediaModal}
                    setOpen={setOpenMediaModal}
                    medias={medias}
                />
            )}
            {openShareModal && (
                <ShareModal
                    onOpenChange={setOpenShareModal}
                    openShareModel={openShareModal}
                />
            )}
        </div>
    );
};

export default MediaGallery;
