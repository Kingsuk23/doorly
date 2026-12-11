'use client';

import { Marker } from 'react-map-gl/maplibre';
import { MapPin } from 'lucide-react';
import { Fragment } from 'react';

import { moneyFormatter } from '@/lib/money-formater';
import Panel from '@/components/shared/panel';
import BaseMap from '@/components/shared/base-map';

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
    lng: null | undefined | number;
}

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
    lng,
}: ListingSummeryProps) => {
    const hasCoords =
        typeof lat === 'number' &&
        typeof lng === 'number' &&
        Number.isFinite(lat) &&
        Number.isFinite(lng);

    const priceNumber = price != null ? Number(price) : NaN;
    const hasPrice = Number.isFinite(priceNumber);

    const address = [street_address, city, pin_code].filter(Boolean).join(', ');

    const stats = [
        bedrooms != null && `${bedrooms} Beds`,
        bathrooms != null && `${bathrooms} Baths`,
        area_size != null && `${area_size} sqft`,
    ].filter(Boolean) as string[];

    return (
        <Panel>
            <div className="flex justify-between">
                <div className="flex flex-col gap-2">
                    {listing_type && (
                        <div className="flex items-center gap-1">
                            <div className="size-2 rounded-full bg-emerald-700" />
                            <span className="font-medium">
                                For {listing_type}
                            </span>
                        </div>
                    )}

                    <h1 className="text-2xl font-bold">
                        {hasPrice
                            ? moneyFormatter.format(priceNumber)
                            : 'Price on request'}
                    </h1>

                    {stats.length > 0 && (
                        <div className="flex items-center gap-2">
                            {stats.map((s, i) => (
                                <Fragment key={s}>
                                    {i > 0 && <span aria-hidden>&bull;</span>}
                                    <span className="font-medium">{s}</span>
                                </Fragment>
                            ))}
                        </div>
                    )}

                    {address && (
                        <p className="text-sm text-muted-foreground">
                            {address}
                        </p>
                    )}
                </div>

                {hasCoords && (
                    <div className="h-30 w-30 overflow-hidden rounded-md max-md:hidden">
                        <BaseMap
                            initialViewState={{
                                longitude: lng,
                                latitude: lat,
                                zoom: 14,
                            }}
                            mapStyle="https://tiles.openfreemap.org/styles/bright"
                            interactive={false}
                            attributionControl={false}
                            style={{ width: '100%', height: '100%' }}
                        >
                            <Marker
                                latitude={lat}
                                longitude={lng}
                                anchor="center"
                            >
                                <MapPin className="size-10 fill-emerald-600 stroke-white" />
                            </Marker>
                        </BaseMap>
                    </div>
                )}
            </div>
        </Panel>
    );
};

export default ListingSummery;
