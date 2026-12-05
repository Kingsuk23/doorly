'use client';

import Map, { MapRef, Marker, NavigationControl } from 'react-map-gl/maplibre';
import { setWorkerUrl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import Panel from '@/components/shared/panel';
import {
    Bike,
    Car,
    ChevronDown,
    Footprints,
    Locate,
    LucideIcon,
    MapPin,
    TrainFront,
    Trash,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

import { useAddressSuggestions } from '@/features/address/queries/use-address-suggections';
import {
    GeoapifyFormattedAutocompleteJSON,
    TravelMode,
} from '@/features/address/types';
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from '@/components/ui/combobox';
import {
    Item,
    ItemContent,
    ItemDescription,
    ItemTitle,
} from '@/components/ui/item';
import { fetchRoutingTime } from '@/features/address/services/fetchAddressSuggestions';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDistance } from 'date-fns';
import { useSlider } from '@/hooks/use-slider';
import { cn } from 'cn';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { capitalizeFirstLetter } from '@/lib/capitalize-first-latter';

setWorkerUrl(
    new URL(
        'maplibre-gl/dist/maplibre-gl-worker.mjs',
        import.meta.url,
    ).toString(),
);

const ZOOM = 15;

type LngLat = { lat: number; lng: number };
type Place = { coordinates: LngLat };

type Travel = {
    address: string;
    distanceM: number;
    timeS: number;
    mode: TravelMode;
};

interface AroundThisListingProps {
    lat: number | null | undefined;
    lon: number | null | undefined;
}

const TRAVEL_ICONS: Record<TravelMode, LucideIcon> = {
    car: Car,
    train: TrainFront,
    bike: Bike,
    walk: Footprints,
};

const Modes = ['car', 'train', 'bike', 'walk'];

const AroundThisListing = ({ lat, lon }: AroundThisListingProps) => {
    const mapRef = useRef<MapRef | null>(null);
    const [dragging, setDragging] = useState(false);
    const [placeFrom, setPlaceFrom] = useState<Place[]>([]);
    const [place, setPlace] = useState('');
    const { data, isFetching } = useAddressSuggestions(place);
    const [routing, setRouting] = useState<Travel[]>([]);
    const [mode, setMode] = useState<TravelMode>('car');
    const [isPending, setIsPending] = useState(false);
    const [mapStyle, setMapStyle] = useState<'bright' | 'satellite'>('bright');

    const currentTabIndex = Math.max(
        Modes.findIndex((item) => item === mode),
        0,
    );
    const mapCurrentTabIndex = Math.max(
        ['bright', 'satellite'].findIndex((item) => item === mapStyle),
        0,
    );
    const { buttonRefs, indicator, tabRef } = useSlider(currentTabIndex);
    const {
        buttonRefs: mapButtonRef,
        indicator: mapIndicator,
        tabRef: mapTabRef,
    } = useSlider(mapCurrentTabIndex);
    const duration = (s: number) =>
        formatDistance(0, s * 1000, { includeSeconds: true });

    const suggestions = data?.data ?? [];

    const bounds = useMemo(() => {
        if (lat == null || lon == null || placeFrom.length === 0) return null;

        const lngs = [lon, ...placeFrom.map((p) => p.coordinates.lng)];
        const lats = [lat, ...placeFrom.map((p) => p.coordinates.lat)];

        return [
            [Math.min(...lngs), Math.min(...lats)],
            [Math.max(...lngs), Math.max(...lats)],
        ] as [[number, number], [number, number]];
    }, [placeFrom, lat, lon]);

    useEffect(() => {
        if (!bounds) return;

        mapRef.current?.fitBounds(bounds, { padding: 60, duration: 800 });
    }, [bounds]);

    if (lat == null || lon == null) return null;
    const handleSelect = async (
        item: GeoapifyFormattedAutocompleteJSON | null,
    ) => {
        const abort = new AbortController();

        setIsPending(true);
        if (!item) return;

        setPlaceFrom((prev) => [
            ...prev,
            {
                coordinates: { lat: item.lat, lng: item.lon },
            },
        ]);
        setPlace('');

        setIsPending(true);

        try {
            const data = await fetchRoutingTime({
                signal: abort.signal,
                from_lat: item.lat,
                from_lng: item.lon,
                mode,
                to_lat: lat,
                to_lng: lon,
            });

            if (!data) return;

            const address = `${item.street}, ${item.city}, ${item.state}, ${item.postcode}, ${item.country}`;

            setRouting((prev) => [
                ...prev,
                {
                    address,
                    distanceM: data.data?.distanceM as number,
                    timeS: data.data?.timeS as number,
                    mode,
                },
            ]);
        } catch (err) {
            if (err instanceof DOMException && err.name === 'AbortError')
                return;
            console.error('routing failed', err);
        } finally {
            if (!abort.signal.aborted) setIsPending(false);
        }
    };
    const recenter = () => {
        if (bounds) {
            mapRef.current?.fitBounds(bounds, { padding: 60, duration: 800 });
        } else {
            mapRef.current?.flyTo({
                center: [lon, lat],
                zoom: ZOOM,
                duration: 800,
            });
        }
    };
    const DropDownIcon = TRAVEL_ICONS[mode as TravelMode];
    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold">Around this home</h2>

                <div className="relative h-75 w-full overflow-hidden rounded-md">
                    <Map
                        ref={mapRef}
                        initialViewState={{
                            longitude: lon,
                            latitude: lat,
                            zoom: ZOOM,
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

                        <Marker latitude={lat} longitude={lon} anchor="bottom">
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
                    </Map>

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

                        {['bright', 'satellite'].map((item, index) => {
                            return (
                                <button
                                    key={item}
                                    type="button"
                                    ref={(el) => {
                                        mapButtonRef.current[index] = el;
                                    }}
                                    aria-pressed={mapStyle === item}
                                    onClick={() =>
                                        setMapStyle(
                                            item as 'bright' | 'satellite',
                                        )
                                    }
                                    className={cn(
                                        'relative z-10 cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                        mapStyle === item
                                            ? 'text-foreground'
                                            : 'text-muted-foreground hover:text-foreground',
                                    )}
                                >
                                    {item}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="flex justify-between items-center">
                    <div className="flex flex-col gap-1">
                        <h3 className="text-xl font-bold">Travel time</h3>
                        <p className="text-sm">My place</p>
                    </div>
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

                        {Modes.map((item, index) => {
                            const Icon = TRAVEL_ICONS[item as TravelMode];
                            return (
                                <button
                                    key={item}
                                    type="button"
                                    ref={(el) => {
                                        buttonRefs.current[index] = el;
                                    }}
                                    aria-pressed={mode === item}
                                    onClick={() => setMode(item as TravelMode)}
                                    className={cn(
                                        'relative z-10 cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                        mode === item
                                            ? 'text-foreground'
                                            : 'text-muted-foreground hover:text-foreground',
                                    )}
                                >
                                    <Icon />
                                </button>
                            );
                        })}
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger className="bg-primary rounded-md text-white p-2 cursor-pointer flex gap-1 items-center md:hidden">
                            <DropDownIcon className="size-6" />
                            {capitalizeFirstLetter(mode)}
                            <ChevronDown className="size-6" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuGroup>
                                {Modes.map((item) => {
                                    const Icon =
                                        TRAVEL_ICONS[item as TravelMode];
                                    return (
                                        <DropdownMenuItem
                                            key={item}
                                            onClick={() =>
                                                setMode(item as TravelMode)
                                            }
                                            className="text-base"
                                        >
                                            <Icon className="size-6" />
                                            {capitalizeFirstLetter(item)}
                                        </DropdownMenuItem>
                                    );
                                })}
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <Combobox
                    items={suggestions}
                    value={null}
                    onValueChange={handleSelect}
                    inputValue={place ?? ''}
                    onInputValueChange={(val, details) => {
                        if (details.reason === 'input-change') {
                            setPlace(val);
                        }
                    }}
                    filter={null}
                    itemToStringLabel={(
                        i: GeoapifyFormattedAutocompleteJSON | null,
                    ) => i?.street ?? i?.formatted ?? ''}
                >
                    <ComboboxInput
                        id="place"
                        placeholder="Enter place or address"
                        className="w-full h-10"
                        showTrigger={false}
                    />
                    <ComboboxContent>
                        <ComboboxEmpty>
                            {isFetching
                                ? 'Searching...'
                                : "Can't find your address? Keep what you typed and fill in the fields below."}
                        </ComboboxEmpty>
                        <ComboboxList>
                            {(item: GeoapifyFormattedAutocompleteJSON) => (
                                <ComboboxItem key={item.placeId} value={item}>
                                    <Item size="xs" className="p-0">
                                        <ItemContent>
                                            <ItemTitle className="whitespace-nowrap">
                                                {item.street || item.formatted}
                                            </ItemTitle>
                                            <ItemDescription>
                                                {item.street || item.formatted},{' '}
                                                {item.city} ,{item.postcode}
                                            </ItemDescription>
                                        </ItemContent>
                                    </Item>
                                </ComboboxItem>
                            )}
                        </ComboboxList>
                    </ComboboxContent>
                </Combobox>

                {routing.length !== 0 && (
                    <div className="flex flex-col gap-2">
                        {routing.map((item, index) => {
                            const Icon = TRAVEL_ICONS[item.mode];
                            return (
                                <div
                                    key={index}
                                    className="p-3 rounded-md bg-muted flex justify-between items-center"
                                >
                                    <div
                                        className="flex md:gap-2 gap-3 items-center
                                    "
                                    >
                                        <Icon className="md:size-4.5 size-6 shrink-0" />
                                        <div className="flex flex-col">
                                            <p className="text-sm line-clamp-1">
                                                {item.address}
                                            </p>
                                            <p className="text-sm text-muted-foreground shrink-0 md:hidden">
                                                {duration(item.timeS)}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="text-sm text-muted-foreground shrink-0 max-md:hidden">
                                        {duration(item.timeS)}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                )}

                {isPending && (
                    <div className="p-2 rounded-md bg-muted flex justify-center items-center">
                        <Skeleton className="h-4 w-30" />
                        <Skeleton className="h-4 w-10" />
                    </div>
                )}
            </div>
        </Panel>
    );
};

export default AroundThisListing;
