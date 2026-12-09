'use client';
import 'maplibre-gl/dist/maplibre-gl.css';

import Map, {
    MapProps,
    MapRef,
    NavigationControl,
} from 'react-map-gl/maplibre';
import { setWorkerUrl } from 'maplibre-gl';
import { Ref } from 'react';

setWorkerUrl(
    new URL(
        'maplibre-gl/dist/maplibre-gl-worker.mjs',
        import.meta.url,
    ).toString(),
);

type BaseMapProps = MapProps & {
    children: React.ReactNode;
    ref?: Ref<MapRef>;
};

const BaseMap = ({
    mapStyle,
    initialViewState,
    attributionControl,
    children,
    ...props
}: BaseMapProps) => {
    return (
        <Map
            mapStyle={mapStyle ?? 'https://tiles.openfreemap.org/styles/bright'}
            initialViewState={initialViewState}
            attributionControl={attributionControl}
            style={{ width: '100%', height: '100%' }}
            {...props}
        >
            <NavigationControl position="top-right" showCompass={false} />
            {children}
        </Map>
    );
};

export default BaseMap;
