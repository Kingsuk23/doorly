'use client';

import Map, { Marker } from 'react-map-gl/maplibre';
import { setWorkerUrl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

import MapPin from './map-pin';
import { HERO_PINS } from '../constants/hero-pin';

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
            mapStyle="https://tiles.openfreemap.org/styles/bright"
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
        </Map>
    );
};

export default HeroMap;
