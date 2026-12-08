import Image from 'next/image';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const CtaBanner = () => {
    return (
        <section className="px-4 md:px-9 mt-24">
            <div className="relative isolate flex min-h-80 flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl px-6 py-14 text-center">
                <Image
                    fill
                    src="/images/pexels-d-goug-211350543-40496792.jpg"
                    alt="mange"
                    loading="lazy"
                    sizes="(min-width: 1280px) 1200px, 100vw"
                    className="-z-20 object-cover"
                />
                <div className="absolute inset-0 -z-10 bg-black/55" />

                <Badge
                    variant="outline"
                    className="rounded-full border-white/40 bg-white/10 px-3 py-1 text-xs font-normal uppercase tracking-wide text-white backdrop-blur-sm"
                >
                    Get started
                </Badge>

                <h2 className="max-w-2xl text-3xl font-semibold leading-tight text-white md:text-4xl">
                    Ready to find your dream property?
                </h2>

                <p className="max-w-xl text-white/85">
                    Whether you&apos;re selling, buying, or renting, our team is
                    here to help.
                </p>

                <Button
                    render={<Link href="/listings/search/us" />}
                    nativeButton={false}
                    size="lg"
                    className="mt-2 h-11 rounded-full px-6"
                >
                    Explore listings
                </Button>
            </div>
        </section>
    );
};

export default CtaBanner;
