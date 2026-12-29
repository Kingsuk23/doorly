import Panel from "@/components/shared/panel";
import ProfileHeaderCardSkeleton from "./profile-header-card-skeleton";
import LikedPropertyCardSkeleton from "./liked-property-card-skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import TourCardSkeleton from "./tour-card-skeleton";
import SavedSearchCardSkeleton from "./saved-search-card-skeleton";
import PropertyListSkeleton from "./property-list-skeleton";

const ProfileContentSkeleton = () => {
  return (
    <>
      <ProfileHeaderCardSkeleton />
      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel className="min-w-0 lg:col-span-2">
          <Skeleton className="w-20 h-4" />
          <div className="mt-4 flex max-h-80 flex-col space-y-4 overflow-y-auto p-px no-scrollbar">
            {Array.from({ length: 8 }).map((_, idx) => (
              <LikedPropertyCardSkeleton key={idx} />
            ))}
          </div>
        </Panel>
        <Panel className="min-w-0">
          <Skeleton className="w-20 h-4" />

          <div className="mt-4 flex max-h-80 flex-col space-y-4 overflow-y-auto p-px no-scrollbar">
            {Array.from({ length: 8 }).map((_, idx) => (
              <TourCardSkeleton key={idx} />
            ))}
          </div>
        </Panel>

        <Panel className="min-w-0">
          <Skeleton className="w-20 h-4" />

          <div className="mt-4 flex max-h-80 flex-col space-y-4 overflow-y-auto p-px no-scrollbar">
            {Array.from({ length: 8 }).map((_, idx) => (
              <SavedSearchCardSkeleton key={idx} />
            ))}
          </div>
        </Panel>
        <Panel className="min-w-0 overflow-x-auto lg:col-span-2">
          <Skeleton className="w-20 h-4" />
          <PropertyListSkeleton />
        </Panel>
      </div>
    </>
  );
};

export default ProfileContentSkeleton;
