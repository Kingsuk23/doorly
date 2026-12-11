import Panel from '@/components/shared/panel';
import { Skeleton } from '@/components/ui/skeleton';

const ListingSummerySkeleton = () => {
    return (
        <Panel>
            <div className="flex justify-between">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-1">
                        <Skeleton className="size-2 rounded-full" />
                        <Skeleton className="h-2 rounded-full w-16" />
                    </div>

                    <Skeleton className="h-4 w-40" />

                    <div className="flex items-center gap-2 w-fit">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="flex items-center gap-1">
                                {i > 0 && (
                                    <span
                                        aria-hidden
                                        className="text-black/10 animate-pulse"
                                    >
                                        &bull;
                                    </span>
                                )}
                                <Skeleton className="h-2 w-16" />
                            </div>
                        ))}
                    </div>

                    <Skeleton className="h-3 w-30" />
                </div>

                <Skeleton className="h-30 w-30 rounded-md max-md:hidden" />
            </div>
        </Panel>
    );
};

export default ListingSummerySkeleton;
