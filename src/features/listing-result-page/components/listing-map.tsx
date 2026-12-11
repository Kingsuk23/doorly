import { useEffect, useMemo, useRef, useState } from 'react';
import { MapRef, Marker, NavigationControl } from 'react-map-gl/maplibre';

import { listing } from '../../listings/types';
import BaseMap from '@/components/shared/base-map';
import { MapPin } from 'lucide-react';
import { cn } from 'cn';
import { moneyFormatter } from '@/lib/money-formater';

interface ListingMapProps {
    listings: listing[];

    currentHoverCard: string | null;
}

const ListingMap = ({ listings, currentHoverCard }: ListingMapProps) => {
    const mapRef = useRef<MapRef>(null);
    const [showCardOnHover, setShowCardOnHover] = useState<string | null>(null);

    const activeId = currentHoverCard ?? showCardOnHover ?? null;

    // find active property
    const activeListing = useMemo(
        () => listings.find((p) => p.id === activeId),
        [listings, activeId],
    );

    const lat = Number(activeListing?.lat);
    const lng = Number(activeListing?.lng);

    // check null
    const hasCoords =
        activeListing != null &&
        activeListing.lat != null &&
        activeListing.lng != null &&
        Number.isFinite(lat) &&
        Number.isFinite(lng);

    // run null checks
    const located = useMemo(
        () =>
            listings.filter(
                (p) => typeof p.lat === 'number' && typeof p.lng === 'number',
            ),
        [listings],
    );

    // calculate the boundaries of the ma base on longitude and latitude
    const bounds = useMemo(() => {
        if (located.length === 0) return undefined;
        const lngs = located.map((p) => p.lng as number);
        const lats = located.map((p) => p.lat as number);
        return [
            [Math.min(...lngs), Math.min(...lats)],
            [Math.max(...lngs), Math.max(...lats)],
        ] as [[number, number], [number, number]];
    }, [located]);

    // reset on refresh
    useEffect(() => {
        if (!bounds) return;
        mapRef.current?.fitBounds(bounds, {
            padding: 60,
            maxZoom: 15,
            duration: 600,
        });
    }, [bounds]);

    return (
        <div className="relative h-[70dvh] min-h-0 overflow-hidden rounded-xl md:h-auto max-md:hidden">
            <BaseMap
                ref={mapRef}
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
                <NavigationControl position="top-right" showCompass={false} />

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
                                onMouseEnter={() => setShowCardOnHover(item.id)}
                                onMouseLeave={() => setShowCardOnHover(null)}
                                onFocus={() => setShowCardOnHover(item.id)}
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
                                {activeListing.title}
                            </p>
                            <p className="text-sm">
                                {moneyFormatter.format(
                                    Number(activeListing.price),
                                )}
                            </p>
                        </div>
                    </Marker>
                )}
            </BaseMap>
        </div>
    );
};

export default ListingMap;
