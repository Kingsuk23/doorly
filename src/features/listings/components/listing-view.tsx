'use client';

import { useSlider } from '@/hooks/use-slider';
import { cn } from 'cn';
import { useListingView } from '../store/listing-view-state';

const VIEW = [
    { label: 'List', value: 'list' },
    { label: 'Map', value: 'map' },
] as const;

const ListingView = () => {
    const view = useListingView((s) => s.view);
    const setView = useListingView((s) => s.setView);

    const currentTabIndex = Math.max(
        VIEW.findIndex((item) => item.value === view),
        0,
    );
    const { buttonRefs, indicator, tabRef } = useSlider(currentTabIndex);

    return (
        <div
            ref={tabRef}
            role="group"
            aria-label="Listing view"
            className="relative inline-flex w-fit items-center rounded-full bg-muted p-1 max-md:hidden"
        >
            <div
                aria-hidden
                className={cn(
                    'pointer-events-none absolute inset-y-1 left-0 z-0 rounded-full bg-background shadow-sm',
                    'transition-[transform,width] duration-300 ease-out',
                    indicator.width === 0 && 'opacity-0',
                )}
                style={{
                    width: indicator.width,
                    transform: `translateX(${indicator.left}px)`,
                }}
            />

            {VIEW.map((item, index) => (
                <button
                    key={item.value}
                    type="button"
                    ref={(el) => {
                        buttonRefs.current[index] = el;
                    }}
                    aria-pressed={view === item.value}
                    onClick={() => setView(item.value)}
                    className={cn(
                        'relative z-10 cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        view === item.value
                            ? 'text-foreground'
                            : 'text-muted-foreground hover:text-foreground',
                    )}
                >
                    {item.label}
                </button>
            ))}
        </div>
    );
};

export default ListingView;
