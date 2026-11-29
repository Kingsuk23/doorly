'use client';

import Map, { Marker } from 'react-map-gl/maplibre';
import { setWorkerUrl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

import MapPin from './map-pin';
import { HERO_PINS } from '../constants/hero-pin';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

setWorkerUrl(
    new URL(
        'maplibre-gl/dist/maplibre-gl-worker.mjs',
        import.meta.url,
    ).toString(),
);

const HeroMap = () => {
    return (
        <Map
            initialViewState={{ longitude: 79, latitude: 22, zoom: 3.8 }}
            mapStyle="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json"
            scrollZoom={false}
            dragPan={false}
            attributionControl={false}
            style={{ width: '100%', height: '100%' }}
        >
            {HERO_PINS.map((pin) => (
                <Marker
                    key={pin.id}
                    latitude={pin.lat}
                    longitude={pin.lng}
                    anchor="center"
                >
                    <MapPin pin={pin} />
                </Marker>
            ))}

            <Marker
                latitude={HERO_PINS[2].lat}
                longitude={HERO_PINS[2].lng}
                offset={[-20, -70]}
            >
                <Card className="p-2 gap-2 shrink-0 ">
                    <CardHeader className="relative aspect-video w-50 overflow-hidden rounded-lg">
                        <Image
                            src={HERO_PINS[2].image}
                            alt={HERO_PINS[2].title}
                            sizes="200px"
                            fill
                            className="object-cover"
                        />
                    </CardHeader>
                    <CardContent className="p-0 space-y-1">
                        <CardTitle className="font-semibold text-black">
                            {HERO_PINS[2].title}
                        </CardTitle>
                        <p className="flex items-center gap-1 text-xs text-muted-foreground">
                            {HERO_PINS[2].city}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {HERO_PINS[2].sqft} sq.ft · {HERO_PINS[2].beds} bed
                            · {HERO_PINS[2].baths} bath
                        </p>

                        <div className="flex items-center justify-between pt-1">
                            <span className="font-semibold">
                                ${HERO_PINS[2].price.toLocaleString()}
                            </span>
                        </div>
                    </CardContent>
                </Card>
            </Marker>
        </Map>
    );
};

export default HeroMap;
