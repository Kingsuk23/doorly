'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useEffect } from 'react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { useNav } from '../../../../hooks/use-nav';
import { useGetFeaturedListing } from '../queries/featured-listings-queries';
import FeaturedListingCardSkeleton from './skeleton/featured-listings-card-skeleton';
import SmallCard from '@/components/shared/small-card';

const FeaturedProperties = () => {
    const { handleNav, navRef, canScrollLeft, canScrollRight } = useNav();

    const { data: result, isPending, isError, error } = useGetFeaturedListing();

    const featuredListings = result?.success ? result.data : [];

    useEffect(() => {
        if (result && !result.success) {
            toast.error(result.error.message, {
                id: 'featured-listings-error',
            });
        } else if (isError) {
            toast.error(error?.message ?? 'Something went wrong', {
                id: 'featured-listings-error',
            });
        }
    }, [result, isError, error]);

    if (isError || (result && !result.success)) return null;
    if (featuredListings.length === 0) return null;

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
                    <Link
                        key={featuredListing.id}
                        href={`/listings/${featuredListing.id}`}
                    >
                        <SmallCard
                            areaSize={featuredListing.areaSize ?? ''}
                            bathrooms={featuredListing.bathrooms ?? ''}
                            bedrooms={featuredListing.bedrooms ?? 0}
                            price={featuredListing.price ?? '0'}
                            thumbnail={featuredListing.thumbnail ?? ''}
                            title={featuredListing.title ?? ''}
                            street_address={
                                featuredListing.street_address ?? ''
                            }
                        />
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default FeaturedProperties;
