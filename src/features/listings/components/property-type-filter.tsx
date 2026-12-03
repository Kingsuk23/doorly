'use client';

import { useFilter } from '@/features/search/hooks/use-filter';
import { useSlider } from '@/hooks/use-slider';
import { cn } from 'cn';
import { useMemo } from 'react';

const propertyTypes: {
    label: string;
    value:
        | ''
        | 'studio'
        | 'land'
        | 'commercial'
        | 'townhouse'
        | 'condo'
        | 'duplex'
        | 'house'
        | 'villa'
        | 'apartment'
        | 'single-family'
        | 'Multi-family';
}[] = [
    { label: 'All properties', value: '' },
    { label: 'Studio', value: 'studio' },
    { label: 'Land', value: 'land' },
    { label: 'Commercial', value: 'commercial' },
    { label: 'Town house', value: 'townhouse' },
    { label: 'Condo', value: 'condo' },
    { label: 'Duplex', value: 'duplex' },
    { label: 'House', value: 'house' },
    { label: 'Villa', value: 'villa' },
    { label: 'Apartment', value: 'apartment' },
    { label: 'Single-family', value: 'single-family' },
    { label: 'Multi-family', value: 'Multi-family' },
];

const PropertyTypeFilters = () => {
    const { filter, setFilter } = useFilter();
    const currentTabIndex = useMemo(
        () =>
            propertyTypes.findIndex(
                (item) => item.value === filter.property_type,
            ),
        [filter.property_type],
    );
    const { buttonRefs, indicator, tabRef } = useSlider(currentTabIndex);

    const handleOnClick = (
        type:
            | ''
            | 'studio'
            | 'land'
            | 'commercial'
            | 'townhouse'
            | 'condo'
            | 'duplex'
            | 'house'
            | 'villa'
            | 'apartment'
            | 'single-family'
            | 'Multi-family',
    ) => {
        setFilter({ property_type: type, page: 1 });
    };

    return (
        <div
            className="relative flex w-full items-center gap-x-2 overflow-x-auto no-scrollbar text-base"
            ref={tabRef}
        >
            {propertyTypes.map((type, index) => {
                const isActive = filter.property_type === type.value;

                return (
                    <button
                        key={type.label}
                        ref={(el) => {
                            buttonRefs.current[index] = el;
                        }}
                        onClick={() => handleOnClick(type.value)}
                        className={cn(
                            'relative z-10 cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                            isActive
                                ? 'text-primary-foreground'
                                : 'text-muted-foreground hover:text-foreground',
                        )}
                    >
                        {type.label}
                    </button>
                );
            })}
            <div
                className={cn(
                    'pointer-events-none absolute top-0 bottom-0 left-0 z-0 rounded-full transition-all duration-300 ease-out bg-primary',
                    indicator.width === 0 && 'opacity-0',
                )}
                style={{
                    width: indicator.width,
                    transform: `translateX(${indicator.left}px)`,
                }}
            />
        </div>
    );
};

export default PropertyTypeFilters;
