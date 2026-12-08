import { Suspense } from 'react';

import BrowseByCitySkeleton from '@/features/home/cities/components/skeletons/browse-by-city-skeleton';
import BrowseByCity from '@/features/home/cities/components/browse-by-city';
import Faqs from '@/features/home/components/faqs';
import CtaBanner from '@/features/home/components/get-started-cta';
import WhyChooseUs from '@/features/home/components/why-choose-us';
import FeaturedProperties from '@/features/home/featured/components/featured-properties';
import Hero from '@/features/home/hero/components/hero';

const Home = () => {
    return (
        <main className="max-w-7xl mx-auto flex flex-col justify-between">
            <Hero />
            <FeaturedProperties />
            <WhyChooseUs />
            <Suspense fallback={<BrowseByCitySkeleton />}>
                <BrowseByCity />
            </Suspense>
            <Faqs />
            <CtaBanner />
        </main>
    );
};

export default Home;
