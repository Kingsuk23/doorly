'use client';

import { Share } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

import type { mediaTableType } from '@/db/schemas/media-db-schema';
import LikeButton from '@/components/shared/like-button';
import MediaModal from '@/features/listing-details-page/components/modals/media-modal';
import ShareModal from '@/features/listing-details-page/components/modals/share-modal';
import { Button } from '@/components/ui/button';

interface MediaGalleryProps {
    medias: mediaTableType[] | undefined;
    title?: string;
    propertyId: string;
    likedId: string | undefined;
}

const MediaGallery = ({
    medias,
    title = 'Property',
    propertyId,
    likedId,
}: MediaGalleryProps) => {
    const [openMediaModal, setOpenMediaModal] = useState(false);
    const [openShareModal, setOpenShareModal] = useState(false);

    if (!medias?.length) {
        return (
            <div className="mt-2 flex aspect-596/350 w-full items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground">
                No photos available
            </div>
        );
    }

    const [main, ...rest] = medias;
    const thumbnails = rest.slice(0, 4);

    return (
        <div className="relative mt-2">
            <button
                className="grid grid-cols-1 gap-2 sm:grid-cols-2 w-full"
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
                    <div className="hidden grid-cols-2 gap-2 sm:grid">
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
                <Button
                    onClick={() => setOpenShareModal(true)}
                    size="icon-lg"
                    type="button"
                >
                    <Share className="text-text-default" size={16} />
                </Button>
                <LikeButton likedId={likedId} propertyId={propertyId} />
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
