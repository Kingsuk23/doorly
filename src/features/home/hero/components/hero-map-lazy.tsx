'use client';
import { useEffect, useState } from 'react';

import HeroMap from './hero-map';

const HeroMapLazy = () => {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        let idleId: number | undefined;
        let timeOutId: ReturnType<typeof setTimeout> | undefined;

        const start = () => {
            if ('requestIdleCallback' in window) {
                idleId = requestIdleCallback(() => setReady(true), {
                    timeout: 2000,
                });
            } else {
                timeOutId = setTimeout(() => setReady(true), 1000);
            }
        };

        if (document.readyState === 'complete') start();
        else window.addEventListener('load', start, { once: true });

        return () => {
            window.removeEventListener('load', start);
            if (idleId) cancelIdleCallback(idleId);
            if (timeOutId) clearTimeout(timeOutId);
        };
    }, []);
    return <div className="size-full">{ready && <HeroMap />}</div>;
};

export default HeroMapLazy;
