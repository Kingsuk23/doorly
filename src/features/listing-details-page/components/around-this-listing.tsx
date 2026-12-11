'use client';

import { MapRef, Marker, NavigationControl } from 'react-map-gl/maplibre';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Locate, MapPin } from 'lucide-react';
import { cn } from 'cn';

import ListingTravelTime from './listing-travel-time';
import BaseMap from '@/components/shared/base-map';
import Panel from '@/components/shared/panel';
import { useSlider } from '@/hooks/use-slider';
import { Place } from '../types';
import { MAP_STYLE } from '../constants/map-type';

interface AroundThisListingProps {
    lat: number | null | undefined;
    lng: number | null | undefined;
}

const AroundThisListing = ({ lat, lng }: AroundThisListingProps) => {
    const [placeFrom, setPlaceFrom] = useState<Place[]>([]);
    const mapRef = useRef<MapRef | null>(null);
    const [dragging, setDragging] = useState(false);

    const [mapStyle, setMapStyle] = useState<'bright' | 'satellite'>('bright');

    const mapCurrentTabIndex = Math.max(
        MAP_STYLE.findIndex((item) => item.value === mapStyle),
        0,
    );

    const {
        buttonRefs: mapButtonRef,
        indicator: mapIndicator,
        tabRef: mapTabRef,
    } = useSlider(mapCurrentTabIndex);

    const bounds = useMemo(() => {
        if (lat == null || lng == null || placeFrom.length === 0) return null;

        const lngs = [lng, ...placeFrom.map((p) => p.coordinates.lng)];
        const lats = [lat, ...placeFrom.map((p) => p.coordinates.lat)];

        return [
            [Math.min(...lngs), Math.min(...lats)],
            [Math.max(...lngs), Math.max(...lats)],
        ] as [[number, number], [number, number]];
    }, [placeFrom, lat, lng]);

    useEffect(() => {
        if (!bounds) return;

        mapRef.current?.fitBounds(bounds, { padding: 60, duration: 800 });
    }, [bounds]);

    if (lat == null || lng == null) return null;

    const recenter = () => {
        if (bounds) {
            mapRef.current?.fitBounds(bounds, { padding: 60, duration: 800 });
        } else {
            mapRef.current?.flyTo({
                center: [lng, lat],
                zoom: 15,
                duration: 800,
            });
        }
    };

    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold">Around this home</h2>

                <div className="relative h-75 w-full overflow-hidden rounded-md">
                    <BaseMap
                        ref={mapRef}
                        initialViewState={{
                            longitude: lng,
                            latitude: lat,
                            zoom: 15,
                        }}
                        mapStyle={
                            mapStyle === 'satellite'
                                ? 'https://api.maptiler.com/maps/hybrid-v4/style.json?key=CxKdwHUZLf5dzWKNZH0Z'
                                : 'https://tiles.openfreemap.org/styles/bright'
                        }
                        attributionControl={false}
                        style={{ width: '100%', height: '100%' }}
                        cursor={dragging ? 'grabbing' : 'grab'}
                        onDragStart={() => setDragging(true)}
                        onDragEnd={() => setDragging(false)}
                    >
                        <NavigationControl
                            position="top-right"
                            showCompass={false}
                        />

                        <Marker latitude={lat} longitude={lng} anchor="bottom">
                            <MapPin className="size-10 fill-emerald-600 stroke-white" />
                        </Marker>

                        {placeFrom &&
                            placeFrom.map((item, index) => (
                                <Marker
                                    key={index}
                                    latitude={item.coordinates.lat}
                                    longitude={item.coordinates.lng}
                                    anchor="bottom"
                                >
                                    <MapPin className="size-10 fill-blue-600 stroke-white" />
                                </Marker>
                            ))}
                    </BaseMap>

                    <button
                        type="button"
                        className="absolute right-2 top-18.5 z-10 cursor-pointer rounded-full bg-background p-2 shadow-md ring-2 ring-white/10 hover:opacity-75"
                        aria-label="Back to property location"
                        onClick={recenter}
                    >
                        <Locate className="size-5" />
                    </button>

                    <div
                        ref={mapTabRef}
                        role="group"
                        aria-label="Listing view"
                        className="absolute top-2 left-2 inline-flex w-fit items-center rounded-full bg-muted p-1 "
                    >
                        <div
                            aria-hidden
                            className={cn(
                                'pointer-events-none absolute inset-y-1 left-0 z-0 rounded-full bg-background shadow-sm',
                                'transition-[transform,width] duration-300 ease-out',
                                mapIndicator.width === 0 && 'opacity-0',
                            )}
                            style={{
                                width: mapIndicator.width,
                                transform: `translateX(${mapIndicator.left}px)`,
                            }}
                        />

                        {MAP_STYLE.map((item, index) => {
                            return (
                                <button
                                    key={item.label}
                                    type="button"
                                    ref={(el) => {
                                        mapButtonRef.current[index] = el;
                                    }}
                                    aria-pressed={mapStyle === item.value}
                                    onClick={() =>
                                        setMapStyle(
                                            item.value as
                                                | 'bright'
                                                | 'satellite',
                                        )
                                    }
                                    className={cn(
                                        'relative z-10 cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                        mapStyle === item.value
                                            ? 'text-foreground'
                                            : 'text-muted-foreground hover:text-foreground',
                                    )}
                                >
                                    {item.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <ListingTravelTime
                    lat={lat}
                    lng={lng}
                    setPlaceFrom={setPlaceFrom}
                />
            </div>
        </Panel>
    );
};

export default AroundThisListing;
