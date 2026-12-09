import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const FeaturedListingsSkeleton = () => {
    return (
        <div className="px-4 md:px-9 mt-12">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <Skeleton className="h-4 w-75 rounded-full" />

                <div className="flex items-center justify-between gap-4 md:justify-end">
                    <div className="rounded-full flex gap-2 items-center h-8 w-fit px-2.5 border border-border">
                        <Skeleton className="md:w-50 w-20 h-2" />
                        <Skeleton className="size-4 rounded-full" />
                    </div>

                    <div className="hidden items-center gap-2 md:flex">
                        <div className="rounded-full size-9 flex justify-center items-center border border-border">
                            <Skeleton className="size-4 rounded-full" />
                        </div>
                        <div className="rounded-full size-9 flex justify-center items-center border border-border">
                            <Skeleton className="size-4 rounded-full" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex gap-3 items-center overflow-x-auto scroll-smooth scrollbar-none mt-6 py-1">
                {Array.from({ length: 15 }).map((_, index) => (
                    <Card className="p-2 gap-2 shrink-0" key={index}>
                        <CardHeader className="aspect-video w-50 p-0">
                            <Skeleton className="size-full rounded-lg" />
                        </CardHeader>

                        <CardContent className="p-0 space-y-1">
                            <Skeleton className="h-5 w-3/4" />

                            <Skeleton className="h-3.5 w-1/3" />

                            <Skeleton className="h-3.5 w-4/5" />

                            <div className="pt-1">
                                <Skeleton className="h-5 w-20" />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default FeaturedListingsSkeleton;
