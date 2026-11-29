'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useNav } from '../hooks/use-nav';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetFeaturedListing } from '../queries/featured-listings-queries';
import { useEffect } from 'react';
import { toast } from '@/components/ui/toast';
import FeaturedListingCardSkeleton from './skeleton/featured-listings-card-skeleton';
import Image from 'next/image';

const FeaturedProperties = () => {
    const { handleNav, navRef, canScrollLeft, canScrollRight } = useNav();

    const { data: result, isPending } = useGetFeaturedListing();

    const featuredListings = result?.success ? result.data : [];

    useEffect(() => {
        if (result && !result.success) {
            toast.add({
                type: 'error',
                description: result.error.message,
            });
        }
    }, [result]);

    return (
        <section className="px-4 md:px-9 mt-12">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <h2 className="font-semibold text-4xl md:max-w-sm">
                    Homes We Think You’ll Love
                </h2>

                <div className="flex items-center justify-between gap-4 md:justify-end">
                    <Button
                        variant="outline"
                        className="rounded-full"
                        render={<Link href="/featured" />}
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
                {featuredListings.map((featuredListing) => (
                    <Card
                        className="p-2 gap-2 shrink-0"
                        key={featuredListing.id}
                    >
                        <CardHeader className="relative aspect-video w-50 overflow-hidden rounded-lg">
                            <Image
                                src={featuredListing.thumbnail ?? ''}
                                alt={featuredListing.title ?? ''}
                                sizes="200px"
                                fill
                                className="object-cover"
                            />
                        </CardHeader>
                        <CardContent className="p-0 space-y-1">
                            <CardTitle className="font-semibold text-black truncate line-clamp-1 max-w-50">
                                {featuredListing.title}
                            </CardTitle>
                            <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                {featuredListing.street_address}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {featuredListing.areaSize} sq.ft ·{' '}
                                {featuredListing.bedrooms}
                                bed · {featuredListing.bathrooms} bath
                            </p>

                            <div className="flex items-center justify-between pt-1">
                                <span className="font-semibold">
                                    ${featuredListing?.price}
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
};

export default FeaturedProperties;
