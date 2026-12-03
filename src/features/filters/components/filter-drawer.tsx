'use client';

import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import PriceFilter from './price/price-filter';
import RoomsFilter from './rooms-filter';
import ListingDetailsFilter from './listing-details/listing-details-filter';
import HomeDetailsFilter from './home-details/home-details-filter';
import HomeFeaturesFilter from './home-features-filter';
import { useFilter } from '@/features/search/hooks/use-filter';

interface filterDrawerProps {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const FilterDrawer = ({ open, setOpen }: filterDrawerProps) => {
    const drawerRef = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(false);
    const { clearFilter } = useFilter();

    useEffect(() => {
        const id = requestAnimationFrame(() => setVisible(open));
        return () => cancelAnimationFrame(id);
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [open, setOpen]);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            const target = event.target as HTMLElement;

            if (drawerRef.current?.contains(target)) return;

            if (
                target.closest(
                    '[data-slot="select-content"], [role="listbox"], [role="option"], [data-base-ui-portal]',
                )
            ) {
                return;
            }

            setOpen(false);
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [setOpen]);

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="filter-drawer-title"
            inert={!open}
            className={`fixed right-0 top-0 z-50 flex h-screen w-full flex-col bg-background shadow-2xl transition-transform duration-300 ease-in-out md:w-140 ${
                visible ? 'translate-x-0' : 'translate-x-full'
            }`}
            ref={drawerRef}
        >
            <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3">
                <h2 className="text-lg font-semibold">Filters</h2>

                <Button onClick={() => setOpen(false)} variant="ghost">
                    <X size={20} />
                </Button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto no-scrollbar p-4 flex flex-col gap-y-4">
                <PriceFilter />
                <hr className="border-border rounded-full -mx-4" />
                <RoomsFilter />
                <hr className="border-border rounded-full -mx-4" />
                <ListingDetailsFilter />
                <hr className="border-border rounded-full -mx-4" />
                <HomeDetailsFilter />
                <hr className="border-border rounded-full -mx-4" />
                <HomeFeaturesFilter />
                <div className="h-4" />
            </div>

            <div className="flex shrink-0 gap-3 border-t border-border-mute bg-bg-default p-4">
                <Button
                    type="button"
                    className="flex-1 rounded-md border border-border-mute px-4 py-3 font-medium transition-colors hover:bg-bg-subtle cursor-pointer h-10"
                    variant="outline"
                    onClick={clearFilter}
                >
                    Clear All
                </Button>
                <Button
                    className="flex-1 h-10"
                    onClick={() => setVisible(false)}
                >
                    Search
                </Button>
            </div>
        </div>
    );
};

export default FilterDrawer;
