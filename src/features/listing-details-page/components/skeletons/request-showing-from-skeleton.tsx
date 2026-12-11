import { Skeleton } from '@/components/ui/skeleton';

const RequestShowingFormSkeleton = () => {
    return (
        <div className="flex flex-col gap-y-4">
            <Skeleton className="h-4 w-30" />
            <div className="flex flex-col gap-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
            </div>
        </div>
    );
};

export default RequestShowingFormSkeleton;
