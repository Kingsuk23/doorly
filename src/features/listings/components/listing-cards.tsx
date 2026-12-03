'use client';

import Map, { MapRef, Marker, NavigationControl } from 'react-map-gl/maplibre';
import { setWorkerUrl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

import { cardData } from '../types';
import ListingPropertyCard from './listing-property-card';
import { MapPin } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { moneyFormatter } from '@/lib/money-formater';
import ListingPagination from './listing-pagination';
import { cn } from 'cn';
import { useListingView } from '../store/listing-view-state';

interface ListingsCardsProps {
    properties: cardData[];
    totalCount: number;
}

setWorkerUrl(
    new URL(
        'maplibre-gl/dist/maplibre-gl-worker.mjs',
        import.meta.url,
    ).toString(),
);

const ListingsCards = ({ properties, totalCount }: ListingsCardsProps) => {
    const [currentHoverCard, setCurrentHoverCard] = useState<string | null>(
        null,
    );
    const [showCardOnHover, setShowCardOnHover] = useState<string | null>(null);

    const view = useListingView((s) => s.view);
    const setView = useListingView((s) => s.setView);

    const activeId = currentHoverCard ?? showCardOnHover ?? null;

    const activeProperty = useMemo(
        () => properties.find((p) => p.id === activeId),
        [properties, activeId],
    );

    const lat = Number(activeProperty?.lat);
    const lng = Number(activeProperty?.lng);
    const hasCoords =
        activeProperty != null &&
        activeProperty.lat != null &&
        activeProperty.lng != null &&
        Number.isFinite(lat) &&
        Number.isFinite(lng);

    const mapRef = useRef<MapRef>(null);

    const located = useMemo(
        () =>
            properties.filter(
                (p) => typeof p.lat === 'number' && typeof p.lng === 'number',
            ),
        [properties],
    );

    const bounds = useMemo(() => {
        if (located.length === 0) return undefined;
        const lngs = located.map((p) => p.lng as number);
        const lats = located.map((p) => p.lat as number);
        return [
            [Math.min(...lngs), Math.min(...lats)],
            [Math.max(...lngs), Math.max(...lats)],
        ] as [[number, number], [number, number]];
    }, [located]);

    useEffect(() => {
        if (!bounds) return;
        mapRef.current?.fitBounds(bounds, {
            padding: 60,
            maxZoom: 15,
            duration: 600,
        });
    }, [bounds]);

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
                        {properties.map((item) => (
                            <ListingPropertyCard
                                key={item.id}
                                address={item.address}
                                areaSize={item.areaSize}
                                bathrooms={item.bathrooms}
                                bedrooms={item.bedrooms}
                                city={item.city}
                                id={item.id}
                                imageUrl={item.imageUrl}
                                likedId={item.likedId}
                                price={item.price}
                                propertyId={item.propertyId}
                                title={item.title}
                                onHover={setCurrentHoverCard}
                            />
                        ))}
                    </div>
                </div>
                <ListingPagination totalCount={totalCount} />
            </div>

            {isMap && (
                <div className="relative h-[70dvh] min-h-0 overflow-hidden rounded-xl md:h-auto max-md:hidden">
                    <Map
                        ref={mapRef}
                        mapStyle="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json"
                        initialViewState={
                            bounds
                                ? {
                                      bounds,
                                      fitBoundsOptions: {
                                          padding: 60,
                                          maxZoom: 15,
                                      },
                                  }
                                : { longitude: 0, latitude: 20, zoom: 1.5 }
                        }
                        attributionControl={{ compact: true }}
                        style={{ width: '100%', height: '100%' }}
                    >
                        <NavigationControl
                            position="top-right"
                            showCompass={false}
                        />

                        {located.map((item) => {
                            const active = item.id === activeId;
                            return (
                                <Marker
                                    key={item.id}
                                    latitude={item.lat as number}
                                    longitude={item.lng as number}
                                    anchor="bottom"
                                    style={{ zIndex: active ? 10 : 0 }}
                                >
                                    <button
                                        type="button"
                                        aria-label={item.title ?? 'Property'}
                                        className="cursor-pointer"
                                        onMouseEnter={() =>
                                            setShowCardOnHover(item.id)
                                        }
                                        onMouseLeave={() =>
                                            setShowCardOnHover(null)
                                        }
                                        onFocus={() =>
                                            setShowCardOnHover(item.id)
                                        }
                                        onBlur={() => setShowCardOnHover(null)}
                                    >
                                        <MapPin
                                            className={cn(
                                                'size-6 transition-transform duration-150',
                                                active && 'scale-125',
                                            )}
                                        />
                                    </button>
                                </Marker>
                            );
                        })}

                        {hasCoords && (
                            <Marker
                                latitude={lat}
                                longitude={lng}
                                anchor="bottom"
                                offset={[0, -44]}
                                style={{ zIndex: 20 }}
                            >
                                <div className="pointer-events-none w-56 rounded-lg bg-white p-2 shadow-lg">
                                    <p className="line-clamp-1 text-sm font-semibold">
                                        {activeProperty.title}
                                    </p>
                                    <p className="text-sm">
                                        {moneyFormatter.format(
                                            Number(activeProperty.price),
                                        )}
                                    </p>
                                </div>
                            </Marker>
                        )}
                    </Map>
                </div>
            )}
        </div>
    );
};

export default ListingsCards;
