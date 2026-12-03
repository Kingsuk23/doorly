import { Skeleton } from '@/components/ui/skeleton';

const SearchToolbarSkeleton = () => {
    return (
        <div className="flex w-full items-center gap-2 md:w-auto">
            <Skeleton className="h-10 w-70 rounded-md" />

            <Skeleton className="h-10 w-30 rounded-md" />

            <Skeleton className="h-10 w-35 hidden md:flex" />
        </div>
    );
};

export default SearchToolbarSkeleton;
