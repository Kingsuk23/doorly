import { Skeleton } from '@/components/ui/skeleton';

const BrowseByCitySkeleton = () => {
    return (
        <section className="px-4 md:px-9 mt-12">
            <div className="space-y-4 max-w-md">
                <Skeleton className="h-7 w-32 rounded-full" />

                <Skeleton className="h-10 w-80 max-w-full" />

                <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-4/5" />
                </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                    <Skeleton key={i} className="aspect-4/5 rounded-2xl" />
                ))}
            </div>
        </section>
    );
};

export default BrowseByCitySkeleton;
