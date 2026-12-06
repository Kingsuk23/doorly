import { Skeleton } from '@/components/ui/skeleton';

const UserMenuSkeleton = () => {
    return (
        <div className="flex items-center gap-4">
            <Skeleton className="h-7 rounded-md w-30" />
            <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="size-8 rounded-full" />
            </div>
        </div>
    );
};

export default UserMenuSkeleton;
