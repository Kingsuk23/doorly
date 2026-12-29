import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const PropertyCardSkeleton = () => (
  <Card className="relative grid shrink-0 grid-cols-[repeat(3,minmax(0,1fr))_2rem] items-center gap-3 overflow-hidden p-0 ring-0 md:grid-cols-[repeat(5,minmax(0,1fr))_2rem]">
    <div className="flex -space-x-2">
      {Array.from({ length: 3 }, (_, i) => (
        <Skeleton
          key={i}
          className="size-8 rounded-full border-2 border-background"
        />
      ))}
    </div>
    <Skeleton className="h-4 w-20 max-w-full" />
    <Skeleton className="h-8 w-16 max-w-full rounded-full" />
    <Skeleton className="h-4 w-12 max-md:hidden" />
    <Skeleton className="h-4 w-24 max-w-full max-md:hidden" />
    <Skeleton className="size-4" />
  </Card>
);

export default PropertyCardSkeleton;
