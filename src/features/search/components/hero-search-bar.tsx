'use client';

import { Button } from '@/components/ui/button';
import Divider from '@/components/ui/divider';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    getPriceRange,
    SALE_PRICE_RANGES,
    SALE_PRICE_FILTER_OPTIONS,
} from '@/features/search/constants/price-ranges';
import { PROPERTY_TYPE_FILTER_OPTIONS } from '@/features/search/constants/property-types';
import { SearchFilters, serialize } from '@/features/search/search-params';
import { LoaderCircle, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';

interface HeroSearchValues {
    location: string;
    property_type: SearchFilters['property_type'];
    budget: string;
}

const HeroSearchBar = () => {
    const route = useRouter();

    const {
        register,
        handleSubmit,
        control,
        formState: { isSubmitting },
    } = useForm<HeroSearchValues>({
        defaultValues: { property_type: 'all', budget: 'all', location: '' },
    });

    const onSubmit: SubmitHandler<HeroSearchValues> = async ({
        budget,
        location,
        property_type,
    }) => {
        const { max, min } = getPriceRange(budget, SALE_PRICE_RANGES);

        const url = serialize(`/location/${location}`, {
            min_price: min,
            mix_price: max,
            property_type,
        });

        route.push(url);
    };
    return (
        <form
            className="mx-auto mt-8 flex md:gap-2 gap-4 md:p-2 p-4 rounded-md shadow-lg items-end md:flex-row flex-col bg-white"
            onSubmit={handleSubmit(onSubmit)}
        >
            <div className="flex flex-col gap-2 flex-1 w-full">
                <Label htmlFor="location" className="text-muted-foreground">
                    Location
                </Label>
                <Input
                    placeholder="Street, City, Zipcode"
                    className="py-2"
                    {...register('location')}
                />
            </div>
            <Divider className="hidden md:block" />
            <div className="flex flex-col gap-2 md:w-30 w-full">
                <Label
                    htmlFor="property-type"
                    className="text-muted-foreground"
                >
                    Property
                </Label>
                <Controller
                    control={control}
                    name="property_type"
                    render={({ field }) => (
                        <Select
                            value={field.value}
                            onValueChange={field.onChange}
                            defaultValue={'all'}
                            items={PROPERTY_TYPE_FILTER_OPTIONS?.map((t) => ({
                                value: t.value,
                                label: t.label,
                            }))}
                        >
                            <SelectTrigger
                                id="property_type"
                                className="w-full h-10"
                            >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectGroup>
                                        {PROPERTY_TYPE_FILTER_OPTIONS.map(
                                            (t) => (
                                                <SelectItem
                                                    key={t.label}
                                                    value={t.value}
                                                >
                                                    {t.label}
                                                </SelectItem>
                                            ),
                                        )}
                                    </SelectGroup>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    )}
                />
            </div>
            <Divider className="hidden md:block" />
            <div className="flex flex-col gap-2 md:w-30 w-full">
                <Label htmlFor="budget" className="text-muted-foreground">
                    Budget
                </Label>
                <Controller
                    control={control}
                    name="budget"
                    render={({ field }) => (
                        <Select
                            value={field.value}
                            defaultValue="all"
                            onValueChange={field.onChange}
                            items={SALE_PRICE_FILTER_OPTIONS?.map((t) => ({
                                value: t.value,
                                label: t.label,
                            }))}
                        >
                            <SelectTrigger
                                id="property_type"
                                className="w-full h-10"
                            >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectGroup>
                                        {SALE_PRICE_FILTER_OPTIONS.map((t) => (
                                            <SelectItem
                                                key={t.label}
                                                value={t.value}
                                            >
                                                {t.label}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    )}
                />
            </div>

            <Button
                size="icon-lg"
                type="submit"
                className="max-md:w-full gap-2"
            >
                <span className="md:hidden">Search</span>
                {isSubmitting ? (
                    <LoaderCircle className="animate-spin max-md:hidden" />
                ) : (
                    <Search className="max-md:hidden" />
                )}
            </Button>
        </form>
    );
};

export default HeroSearchBar;
