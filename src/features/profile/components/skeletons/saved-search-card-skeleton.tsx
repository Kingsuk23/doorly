import { Skeleton } from "@/components/ui/skeleton";

const SavedSearchCardSkeleton = () => (
  <div className="flex shrink-0 items-center gap-3 rounded-lg border p-3">
    <Skeleton className="size-10 shrink-0 rounded-md" />

    <div className="min-w-0 flex-1 space-y-2">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-24" />
    </div>

    <Skeleton className="size-4 shrink-0" />
  </div>
);

export default SavedSearchCardSkeleton;
