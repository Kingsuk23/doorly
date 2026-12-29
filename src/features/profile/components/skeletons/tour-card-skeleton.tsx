import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const TourCardSkeleton = () => (
  <Card className="flex w-full min-w-0 shrink-0 flex-row items-start gap-3 rounded-lg p-3">
    <Skeleton className="size-9 shrink-0 rounded-md" />

    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <Skeleton className="h-5 w-28" />
      <Skeleton className="h-4 w-48 max-w-full" />
      <Skeleton className="h-4 w-32" />
    </div>
  </Card>
);

export default TourCardSkeleton;
