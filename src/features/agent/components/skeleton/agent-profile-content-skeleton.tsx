import TableSkeleton from "@/components/shared/skeleton/table-skeleton";
import AgentProfileCardSkeleton from "./agent-profile-card-skeleton";
import Panel from "@/components/shared/panel";
import { Skeleton } from "@/components/ui/skeleton";
import ListingCardSkeleton from "./listing-card-skeleton";
import { Card } from "@/components/ui/card";

const AgentProfileContentSkeleton = () => {
  return (
    <>
      <AgentProfileCardSkeleton />
      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel className="min-w-0 overflow-x-auto lg:col-span-2">
          <Skeleton className="w-20 h-4" />
          <div className="mt-4 flex flex-col">
            <div className="flex items-center justify-between">
              <div className="flex gap-2 items-center">
                <Skeleton className="h-6 w-15" />
                <Skeleton className="h-6 w-15" />
                <Skeleton className="h-6 w-15" />
              </div>
              <Skeleton className="h-6 w-15" />
            </div>

            <div className="flex max-h-80 flex-col space-y-4 overflow-y-auto p-px no-scrollbar mt-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <ListingCardSkeleton key={idx} />
              ))}
            </div>
            <div className="flex items-center justify-center space-x-2 py-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <Skeleton key={idx} className="size-9 rounded-md shrink-0" />
              ))}
            </div>
          </div>
        </Panel>

        <Panel className="min-w-0">
          <Skeleton className="w-20 h-4" />

          <div className="mt-4 flex max-h-80 flex-col space-y-4 overflow-y-auto p-px no-scrollbar">
            {Array.from({ length: 8 }).map((_, idx) => (
              <Card className="flex w-full min-w-0 shrink-0 flex-row items-start gap-3 rounded-lg p-3">
                <Skeleton className="size-9 shrink-0 rounded-md" />

                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <Skeleton className="h-5 w-28" />
                  <Skeleton className="h-4 w-48 max-w-full" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </Card>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
};

export default AgentProfileContentSkeleton;
