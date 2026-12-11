'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { useNav } from '@/hooks/use-nav';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRecommendedHouse } from '../../listings/queries/listing-queries';
import FeaturedListingCardSkeleton from '@/features/home/featured/components/skeleton/featured-listing-card-skeleon';
import { useEffect } from 'react';
import toast from 'react-hot-toast';

interface RecommendedHouseProps {
    lat: number | undefined | null;
    lng: number | undefined | null;
    listingId: string | undefined;
    city: string | undefined | null;
}

const RecommendedHouse = ({
    lat,
    listingId,
    lng,
    city,
}: RecommendedHouseProps) => {
    const { handleNav, navRef, canScrollLeft, canScrollRight } = useNav();

    const { isPending, data, isError, error } = useRecommendedHouse(
        lat as number,
        lng as number,
        listingId as string,
    );

    useEffect(() => {
        if (isError) {
            toast.error(error.message ?? 'Something went wrong');
        } else if (!data?.success && data?.error) {
            toast.error(data.error.message);
        }
    }, []);

    const listings = data?.success ? data.data : [];

    if (listings.length === 0) return null;

    return (
        <div className="my-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <h2 className="font-semibold text-4xl">
                    Recommended house for you
                </h2>

                <div className="flex items-center justify-between gap-4 md:justify-end">
                    <Button
                        variant="outline"
                        className="rounded-full"
                        render={<Link href={`/listings/search/${city}`} />}
                        nativeButton={false}
                    >
                        <span className="md:hidden">View all</span>
                        <span className="hidden md:inline">
                            View all properties
                        </span>
                        <ChevronRight />
                    </Button>

                    <div className="hidden items-center gap-2 md:flex">
                        <Button
                            variant="outline"
                            size="icon-lg"
                            className="rounded-full"
                            onClick={() => handleNav('left')}
                            disabled={!canScrollLeft}
                        >
                            <ChevronLeft />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon-lg"
                            className="rounded-full"
                            onClick={() => handleNav('right')}
                            disabled={!canScrollRight}
                        >
                            <ChevronRight />
                        </Button>
                    </div>
                </div>
            </div>
            <div
                className="flex gap-3 items-center overflow-x-auto scroll-smooth scrollbar-none mt-6 py-1"
                ref={navRef}
            >
                {isPending &&
                    Array.from({ length: 15 }).map((_, index) => (
                        <FeaturedListingCardSkeleton key={index} />
                    ))}
                {listings.map((listing) => (
                    <Card className="p-2 gap-2 shrink-0" key={listing.id}>
                        <CardHeader className="relative aspect-video w-50 overflow-hidden rounded-lg">
                            <Image
                                src={listing.imageUrl ?? ''}
                                alt={listing.title ?? ''}
                                sizes="200px"
                                fill
                                className="object-cover"
                            />
                        </CardHeader>
                        <CardContent className="p-0 space-y-1">
                            <CardTitle className="font-semibold text-black truncate line-clamp-1 max-w-50">
                                {listing.title}
                            </CardTitle>
                            <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                {listing.street_address}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {listing.area_size} sq.ft · {listing.beds}
                                bed · {listing.beths} bath
                            </p>

                            <div className="flex items-center justify-between pt-1">
                                <span className="font-semibold">
                                    ${listing?.price}
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default RecommendedHouse;
