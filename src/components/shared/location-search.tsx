'use client';

import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const LocationSearch = () => {
    const router = useRouter();
    const [input, setInput] = useState('');

    const handleSearch = () => {
        const query = input.trim();
        if (!query) return;

        router.push(`/listings/search/${encodeURIComponent(query)}`);
    };
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                handleSearch();
            }}
            role="search"
            className="relative w-full md:w-75"
        >
            <Input
                type="search"
                enterKeyHint="search"
                placeholder="City, street, zipcode"
                className="w-full"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <Button
                type="submit"
                aria-label="Search"
                className="absolute right-1 top-1/2 -translate-y-1/2"
            >
                <Search className="size-4" />
            </Button>
        </form>
    );
};

export default LocationSearch;
