import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

import { getTopCities } from '../actions/get-top-cities';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const BrowseByCity = async () => {
    const result = await getTopCities();

    if (!result.success) {
        return null;
    }

    const cities = result.data;

    if (cities.length === 0) return null;
    return (
        <section className="px-4 md:px-9 mt-12">
            <div className="flex items-end justify-between gap-6">
                <div className="space-y-4 max-w-md">
                    <Badge
                        variant="outline"
                        className="rounded-full p-3 text-xs font-normal uppercase tracking-wide"
                    >
                        Explore cities
                    </Badge>
                    <h2 className="text-4xl font-semibold">
                        Find Homes in Your City
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                        Browse properties by location and discover what&apos;s
                        available in the places you want to live.
                    </p>
                </div>
                <Button
                    variant="outline"
                    className="rounded-full hidden md:inline-flex"
                    render={<Link href="/cities" />}
                    nativeButton={false}
                >
                    View all cities <ChevronRight />
                </Button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
                {cities.map((c) => (
                    <Link
                        key={c.id}
                        href={`listings/search/${encodeURIComponent(c.name)}`}
                        className="group relative aspect-4/5 overflow-hidden rounded-2xl bg-muted"
                    >
                        <Image
                            src={c.image ?? ''}
                            alt={c.name}
                            fill
                            loading="lazy"
                            sizes="(min-width: 768px) 25vw, 50vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
                        <div className="absolute bottom-4 left-4 text-white">
                            <p className="text-lg font-semibold">{c.name}</p>
                            <p className="text-sm text-white/80">
                                {c.count}{' '}
                                {c.count === 1 ? 'property' : 'properties'}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default BrowseByCity;
