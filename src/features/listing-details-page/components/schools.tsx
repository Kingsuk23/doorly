'use client';

import { MapPin } from 'lucide-react';
import toast from 'react-hot-toast';
import { useEffect } from 'react';

import { capitalizeFirstLetter } from '@/lib/capitalize-first-latter';
import Panel from '@/components/shared/panel';
import { useSchools } from '../queries/places-queries';
import { ISCED_LABEL } from '../constants/schools-label';
import { formatDistance } from '@/lib/distance-format';
import NearbyItemSkeleton from './skeletons/nearby-item-skeleton';

interface schoolsProps {
    lat: number | null | undefined;
    lng: number | null | undefined;
    address_id: string | undefined;
}

const Schools = ({ lat, lng, address_id }: schoolsProps) => {
    const {
        isPending,
        data: result,
        isError,
        error,
    } = useSchools(lat as number, lng as number, address_id as string);

    useEffect(() => {
        if (isError) {
            toast.error(error.message);
        } else if (!result?.success && result?.error) {
            toast.error(result.error.message);
        }
    }, [error, isError, result]);

    const schools = result?.success ? result.data : [];

    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold">Schools</h2>

                {isPending ? (
                    <ul
                        className="divide-y"
                        aria-busy="true"
                        aria-live="polite"
                    >
                        <span className="sr-only">Loading nearby places</span>
                        {Array.from({ length: 5 }, (_, i) => (
                            <NearbyItemSkeleton key={i} index={i} />
                        ))}
                    </ul>
                ) : (
                    <ul className="flex flex-col divide-y divide-border max-h-70 overflow-y-auto">
                        {schools.length === 0 ? (
                            <p className="">
                                No school found around this property
                            </p>
                        ) : (
                            schools?.map((item) => {
                                const level = item.isced
                                    ? ISCED_LABEL[Number(item.isced)]
                                    : null;

                                const details = [
                                    item.operator
                                        ? capitalizeFirstLetter(item.operator)
                                        : null,
                                    item.grades
                                        ? `Grades ${item.grades}`
                                        : null,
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
                                            <MapPin
                                                className="size-4"
                                                aria-hidden
                                            />
                                            {formatDistance(item.distanceM)}
                                        </span>
                                    </li>
                                );
                            })
                        )}
                    </ul>
                )}
            </div>
        </Panel>
    );
};

export default Schools;
