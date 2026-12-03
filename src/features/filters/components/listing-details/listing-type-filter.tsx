import { useFilter } from '@/features/search/hooks/use-filter';
import { useSlider } from '@/hooks/use-slider';
import { cn } from 'cn';
import { LISTENING_TYPES } from '../../constants/listing-types';

const ListingTypeFilter = () => {
    const { filter, setFilter } = useFilter();

    const currentTabIndex = LISTENING_TYPES.findIndex(
        (item) => item.value === filter.listing_type,
    );
    const { buttonRefs, indicator, tabRef } = useSlider(currentTabIndex);
    return (
        <div
            ref={tabRef}
            role="group"
            aria-label="Listing view"
            className="relative inline-flex w-full items-center rounded-md bg-black/10 p-1"
        >
            <div
                aria-hidden
                className={cn(
                    'pointer-events-none absolute inset-y-1 left-0 z-0 rounded-md bg-background shadow-sm',
                    'transition-[transform,width] duration-300 ease-out',
                    indicator.width === 0 && 'opacity-0',
                )}
                style={{
                    width: indicator.width,
                    transform: `translateX(${indicator.left}px)`,
                }}
            />

            {LISTENING_TYPES.map((item, index) => (
                <button
                    key={item.value}
                    type="button"
                    ref={(el) => {
                        buttonRefs.current[index] = el;
                    }}
                    aria-pressed={filter.listing_type === item.value}
                    onClick={() =>
                        setFilter({
                            listing_type: item.value as 'rent' | 'sale',
                        })
                    }
                    className={cn(
                        'relative z-10 cursor-pointer whitespace-nowrap rounded-md text-center flex-1 py-2.5 text-sm font-medium transition-colors',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        filter.listing_type === item.value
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

export default ListingTypeFilter;
