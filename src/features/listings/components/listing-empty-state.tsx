'use client';

import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useFilter } from '@/features/search/hooks/use-filter';
import { Home } from 'lucide-react';
import Link from 'next/link';

function PlaceholderCard({ className }: { className?: string }) {
    return (
        <div
            aria-hidden
            className={`flex gap-4 rounded-md border bg-background p-2 shadow-md ${className ?? ''}`}
        >
            <div className="rounded-md bg-black/5 p-3">
                <Home className="size-6 text-muted-foreground" />
            </div>
            <div className="flex flex-col items-start justify-center gap-3">
                <Skeleton className="h-3 w-50 rounded-full" />
                <Skeleton className="h-2 w-30 rounded-full" />
            </div>
        </div>
    );
}

const ListingsEmptyState = ({}) => {
    const { clearFilter, hasFilters } = useFilter();
    return (
        <div className="flex h-[calc(100%-10rem)] min-h-96 flex-col items-center justify-center gap-6 px-4 text-center">
            <div className="relative">
                <PlaceholderCard className="border-border opacity-50" />
                <PlaceholderCard className="relative z-20 -mt-3 scale-110 border-blue-300" />
                <PlaceholderCard className="-mt-3 border-border opacity-50" />
            </div>

            <div className="space-y-1">
                <h2 className="text-xl font-semibold">No listings found</h2>
                <p className="max-w-sm text-sm text-muted-foreground">
                    {hasFilters
                        ? "We couldn't find any listings that match your filters. Try removing some filters or searching a different area."
                        : "We couldn't find any listings in this area. Try searching a different location."}
                </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
                {hasFilters && (
                    <Button className="h-10" onClick={clearFilter}>
                        Clear all filters
                    </Button>
                )}
            </div>
        </div>
    );
};

export default ListingsEmptyState;
