import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const FeaturedListingCardSkeleton = () => {
    return (
        <Card className="p-2 gap-2 shrink-0">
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
    );
};

export default FeaturedListingCardSkeleton;
