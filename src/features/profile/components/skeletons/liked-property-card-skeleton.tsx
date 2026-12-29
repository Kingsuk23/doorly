import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const LikedPropertyCardSkeleton = () => (
  <Card className="relative shrink-0 gap-0 overflow-hidden p-0">
    <div className="flex gap-3 p-2 sm:gap-4">
      <Skeleton className="aspect-square w-28 shrink-0 rounded-lg sm:aspect-4/3 sm:w-44" />

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 py-1">
        <div className="space-y-2 pr-10">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>

        <div className="flex gap-3">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-4 w-16" />
        </div>

        <Skeleton className="h-6 w-28" />
      </div>
    </div>

    <Skeleton className="absolute right-2 top-2 size-8 rounded-full" />
  </Card>
);

export default LikedPropertyCardSkeleton;
