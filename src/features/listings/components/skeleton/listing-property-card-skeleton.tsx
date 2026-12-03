import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const ListingPropertyCardSkeleton = () => {
    return (
        <Card className="p-2 gap-2 relative" aria-hidden>
            <CardHeader className="relative aspect-video w-full overflow-hidden rounded-lg p-0">
                <Skeleton className="h-full w-full rounded-lg" />
            </CardHeader>

            <CardContent className="p-0 space-y-1">
                <Skeleton className="h-7 w-3/4" />

                <Skeleton className="h-5 w-1/2" />

                <Skeleton className="h-5 w-2/3" />

                <Skeleton className="h-6 w-1/3" />
            </CardContent>

            <Skeleton className="absolute right-4 top-4 size-10 rounded-full" />
        </Card>
    );
};

export default ListingPropertyCardSkeleton;
