import { Skeleton } from '@/components/ui/skeleton';

const MediaGallerySkeleton = () => {
    return (
        <div className="relative mt-2">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Skeleton className="aspect-596/350 w-full rounded-xl" />

                <div className="hidden grid-cols-2 grid-rows-2 gap-3 sm:grid">
                    {Array.from({ length: 4 }, (_, i) => (
                        <Skeleton
                            key={i}
                            className="h-full w-full rounded-xl"
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MediaGallerySkeleton;
