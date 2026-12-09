'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { cn } from 'cn';

import { listing } from '../../listings/types';
import ListingPropertyCard from './listing-property-card';
import ListingPagination from './listing-pagination';
import { useListingView } from '../../listings/store/listing-view-state';

const ListingMap = dynamic(() => import('./listing-map'), { ssr: false });

interface ListingsCardsProps {
    listings: listing[];
    totalCount: number;
}

const ListingResults = ({ listings, totalCount }: ListingsCardsProps) => {
    const [currentHoverCard, setCurrentHoverCard] = useState<string | null>(
        null,
    );

    const view = useListingView((s) => s.view);
    const setView = useListingView((s) => s.setView);

    const isMap = view === 'map';

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) setView('list');
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [setView]);

    return (
        <div
            className={cn(
                'mt-6 grid grid-cols-1 gap-4',
                isMap
                    ? 'md:h-[calc(100dvh-4rem)] md:grid-cols-2'
                    : 'md:grid-cols-1',
            )}
        >
            <div className={cn('min-h-0 flex-col', isMap ? 'md:flex' : 'flex')}>
                <div
                    className={cn(
                        'min-h-0 flex-1 p-0.5',
                        isMap && 'scroll-smooth md:overflow-y-auto md:pr-2',
                    )}
                >
                    <div
                        className={cn(
                            'grid grid-cols-1 auto-rows-max gap-4 sm:grid-cols-2',
                            !isMap && 'lg:grid-cols-3',
                            isMap && 'md:grid-cols-1 lg:grid-cols-2',
                        )}
                    >
                        {listings.map((item) => (
                            <ListingPropertyCard
                                key={item.id}
                                listing={item}
                                onHover={setCurrentHoverCard}
                            />
                        ))}
                    </div>
                </div>
                <ListingPagination totalCount={totalCount} />
            </div>

            {isMap && (
                <ListingMap
                    currentHoverCard={currentHoverCard}
                    listings={listings}
                />
            )}
        </div>
    );
};

export default ListingResults;
