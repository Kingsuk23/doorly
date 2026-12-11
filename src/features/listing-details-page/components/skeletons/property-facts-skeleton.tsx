import { Skeleton } from '@/components/ui/skeleton';

export function PropertyFactSkeleton() {
    return (
        <div className="flex w-full items-center gap-2 rounded-md bg-neutral-50 p-3">
            <Skeleton aria-hidden className="size-5 rounded-md shrink-0" />
            <div className="flex min-w-0 flex-col gap-1">
                <Skeleton className="w-25 h-2 rounded-full" />
                <Skeleton className="h-2 w-16 rounded-full" />
            </div>
        </div>
    );
}
