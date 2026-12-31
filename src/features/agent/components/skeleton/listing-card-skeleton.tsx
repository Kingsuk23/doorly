import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const ListingCardSkeleton = () => (
  <Card className="relative shrink-0 gap-0 overflow-hidden p-0">
    <Skeleton className="absolute right-2 top-2 size-6" />

    <div className="flex gap-3 p-2 sm:gap-4">
      <Skeleton className="aspect-square w-28 shrink-0 self-start rounded-lg sm:aspect-4/3 sm:w-44" />

      <div className="flex min-w-0 flex-1 flex-col gap-2 py-1">
        <div className="space-y-2 pr-10">
          <div className="flex gap-1.5">
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-5 w-14 rounded-full" />
          </div>
          <Skeleton className="h-5 w-3/4" />
        </div>

        <Skeleton className="h-6 w-28" />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-4">
            <Skeleton className="h-4 w-14" />
            <Skeleton className="h-4 w-14" />
            <Skeleton className="h-4 w-14" />
          </div>
          <Skeleton className="h-8 w-24" />
        </div>
      </div>
    </div>
  </Card>
);

export default ListingCardSkeleton;
