import { Skeleton } from "@/components/ui/skeleton";
import PropertyCardSkeleton from "./property-card-skeleton";

const PropertyListSkeleton = () => {
  return (
    <div className="mt-4 flex flex-col">
      <div className="flex items-center justify-between">
        <div className="flex gap-2 items-center">
          <Skeleton className="h-3 w-15" />
          <Skeleton className="h-3 w-15" />
        </div>
        <Skeleton className="h-3 w-15" />
      </div>

      <div className="flex max-h-80 flex-col space-y-4 overflow-y-auto p-px no-scrollbar mt-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <PropertyCardSkeleton key={idx} />
        ))}
      </div>
      <div className="flex items-center justify-center space-x-2 py-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <Skeleton key={idx} className="size-9 rounded-md shrink-0" />
        ))}
      </div>
    </div>
  );
};

export default PropertyListSkeleton;
