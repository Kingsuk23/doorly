import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from 'cn';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAddressSuggestions } from '@/features/address/queries/use-address-suggections';
import { useSlider } from '@/hooks/use-slider';
import { capitalizeFirstLetter } from '@/lib/capitalize-first-latter';
import {
    TRAVEL_ICONS,
    TRAVEL_MODE,
    TravelModeType,
} from '../constants/tarvel-mode';
import { GeoapifyFormattedAutocompleteJSON } from '@/features/address/types';
import { Place, Travel } from '../types';
import { fetchRoutingTime } from '@/features/address/services/fetchAddressSuggestions';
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
import { duration } from '@/lib/duration';
import { Skeleton } from '@/components/ui/skeleton';
import toast from 'react-hot-toast';
import { useMutation } from '@tanstack/react-query';

interface ListingTravelTimeProps {
    lat: number;
    lng: number;
    setPlaceFrom: React.Dispatch<React.SetStateAction<Place[]>>;
}

const ListingTravelTime = ({
    lat,
    lng,
    setPlaceFrom,
}: ListingTravelTimeProps) => {
    const [place, setPlace] = useState('');
    const [routing, setRouting] = useState<Travel[]>([]);

    const [mode, setMode] =
        useState<(typeof TRAVEL_MODE)[number]['value']>('car');

    const { mutate, isPending } = useMutation({
        mutationFn: async ({
            item,
            mode,
        }: {
            item: GeoapifyFormattedAutocompleteJSON;
            mode: TravelModeType;
        }) => {
            const res = await fetchRoutingTime({
                from_lat: item.lat,
                from_lng: item.lon,
                to_lat: lat,
                to_lng: lng,
                mode,
            });

            if (!res.data) throw new Error('No route found');

            const timeS = Number(res.data?.timeS);
            const distanceM = Number(res.data?.distanceM);

            if (!Number.isFinite(timeS) || !Number.isFinite(distanceM)) {
                throw new Error('No route found');
            }

            return { timeS, distanceM };
        },

        onSuccess: (data, { item, mode }) => {
            const address = [
                item.street,
                item.city,
                item.state,
                item.postcode,
                item.country,
            ]
                .filter(Boolean)
                .join(', ');

            setPlaceFrom((prev) => [
                ...prev,
                { coordinates: { lat: item.lat, lng: item.lon } },
            ]);

            setRouting((prev) => [
                ...prev,
                {
                    address,
                    distanceM: data.distanceM,
                    timeS: data.timeS,
                    mode,
                },
            ]);
        },

        onError: (error) => {
            console.error('routing failed', error);
            toast.error('Could not calculate travel time for this place.');
        },
    });

    const currentTabIndex = Math.max(
        TRAVEL_MODE.findIndex((item) => item.value === mode),
        0,
    );

    const { buttonRefs, indicator, tabRef } = useSlider(currentTabIndex);

    const { data, isFetching, isError, error } = useAddressSuggestions(place);

    const suggestions = data?.data ?? [];

    const handleSelect = async (
        item: GeoapifyFormattedAutocompleteJSON | null,
    ) => {
        if (!item) return;
        setPlace('');
        mutate({ item, mode });
    };

    const DropDownIcon = TRAVEL_ICONS[mode as TravelModeType];

    useEffect(() => {
        if (isError) {
            toast.error(error.message ?? 'Something went wrong');
        }
    }, [isError, error]);

    return (
        <div className="flex flex-col gap-4">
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

                    {TRAVEL_MODE.map((item, index) => (
                        <button
                            key={item.label}
                            type="button"
                            ref={(el) => {
                                buttonRefs.current[index] = el;
                            }}
                            aria-pressed={mode === item.value}
                            onClick={() => setMode(item.value)}
                            className={cn(
                                'relative z-10 cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                mode === item.value
                                    ? 'text-foreground'
                                    : 'text-muted-foreground hover:text-foreground',
                            )}
                        >
                            <item.icon />
                        </button>
                    ))}
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger className="bg-primary rounded-md text-white p-2 cursor-pointer flex gap-1 items-center md:hidden">
                        <DropDownIcon className="size-6" />
                        {capitalizeFirstLetter(mode)}
                        <ChevronDown className="size-6" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuGroup>
                            {TRAVEL_MODE.map((item) => (
                                <DropdownMenuItem
                                    key={item.label}
                                    onClick={() => setMode(item.value)}
                                    className="text-base"
                                >
                                    <item.icon className="size-6" />
                                    {capitalizeFirstLetter(item.label)}
                                </DropdownMenuItem>
                            ))}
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
    );
};

export default ListingTravelTime;
