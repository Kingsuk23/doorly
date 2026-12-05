'use client';

import Map, { Marker } from 'react-map-gl/maplibre';
import { setWorkerUrl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

import Panel from '@/components/shared/panel';
import { moneyFormatter } from '@/lib/money-formater';
import { MapPin } from 'lucide-react';

interface ListingSummeryProps {
    price: string | null | undefined;
    street_address: string | undefined;
    city: string | undefined;
    bedrooms: number | null | undefined;
    bathrooms: string | null | undefined;
    area_size: string | null | undefined;
    pin_code: string | undefined;
    listing_type: 'rent' | 'sale' | undefined;
    lat: null | undefined | number;
    lon: null | undefined | number;
}

setWorkerUrl(
    new URL(
        'maplibre-gl/dist/maplibre-gl-worker.mjs',
        import.meta.url,
    ).toString(),
);

const ListingSummery = ({
    price,
    area_size,
    bathrooms,
    bedrooms,
    city,
    pin_code,
    listing_type,
    street_address,
    lat,
    lon,
}: ListingSummeryProps) => {
    return (
        <Panel>
            <div className="flex justify-between">
                <div className="flex flex-col gap-2">
                    <div className="flex flex-col gap-2 items-start">
                        <div className="flex gap-1 items-center">
                            <div className="size-2 rounded-full bg-emerald-700" />
                            <span className="font-medium">
                                For {listing_type}
                            </span>
                        </div>
                        <h1 className="text-2xl font-bold">
                            {moneyFormatter.format(Number(price))}
                        </h1>
                    </div>

                    <div className="flex gap-2 items-center">
                        <span className="font-medium">{bedrooms} Beds</span>
                        &bull;
                        <span className="font-medium">{bathrooms} Baths</span>
                        &bull;
                        <span className="font-medium">{area_size} sqft</span>
                    </div>

                    <p className="text-muted-foreground text-sm">
                        {street_address}, {city}, {pin_code}
                    </p>
                </div>
                <div className="w-30 h-30 max-md:hidden rounded-md overflow-hidden">
                    <Map
                        initialViewState={{
                            longitude: lon as number,
                            latitude: lat as number,
                            zoom: 14,
                        }}
                        mapStyle="https://tiles.openfreemap.org/styles/bright"
                        interactive={false}
                        attributionControl={false}
                        style={{ width: '100%', height: '100%' }}
                    >
                        <Marker
                            latitude={lat as number}
                            longitude={lon as number}
                            anchor="center"
                        >
                            <MapPin className="fill-emerald-600 stroke-white size-10" />
                        </Marker>
                    </Map>
                </div>
            </div>
        </Panel>
    );
};

export default ListingSummery;
