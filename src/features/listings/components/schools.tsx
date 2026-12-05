'use client';

import Panel from '@/components/shared/panel';
import { useSchools } from '../queries/places-queries';
import { MapPin } from 'lucide-react';
import { capitalizeFirstLetter } from '@/lib/capitalize-first-latter';

const ISCED_LABEL: Record<number, string> = {
    0: 'Pre-primary',
    1: 'Primary',
    2: 'Middle',
    3: 'High',
};

const formatDistance = (m: number) =>
    m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1)} km`;

interface schoolsProps {
    lat: number | null | undefined;
    lon: number | null | undefined;
}

const Schools = ({ lat, lon }: schoolsProps) => {
    const { isPending, data: result } = useSchools(
        lat as number,
        lon as number,
    );

    const schools = result?.success ? result.data : [];

    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold">Schools</h2>

                <ul className="flex flex-col divide-y divide-border max-h-70 overflow-y-auto">
                    {schools?.map((item) => {
                        const level = item.isced
                            ? ISCED_LABEL[Number(item.isced)]
                            : null;

                        // only keep details that exist
                        const details = [
                            item.operator
                                ? capitalizeFirstLetter(item.operator)
                                : null,
                            item.grades ? `Grades ${item.grades}` : null,
                        ].filter(Boolean);

                        return (
                            <li
                                key={`${item.name}-${item.distanceM}`}
                                className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                            >
                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <p className="truncate font-medium">
                                            {item.name}
                                        </p>
                                        {level && (
                                            <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                                                {level}
                                            </span>
                                        )}
                                    </div>

                                    {details.length > 0 && (
                                        <p className="mt-0.5 text-sm text-muted-foreground">
                                            {details.join(' · ')}
                                        </p>
                                    )}
                                </div>

                                <span className="flex shrink-0 items-center gap-1 text-sm text-muted-foreground">
                                    <MapPin className="size-4" aria-hidden />
                                    {formatDistance(item.distanceM)}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </Panel>
    );
};

export default Schools;
