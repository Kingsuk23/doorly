import { create } from 'zustand';

interface ListingViewProps {
    view: 'list' | 'map';
    setView: (view: 'list' | 'map') => void;
}

export const useListingView = create<ListingViewProps>((set) => ({
    view: 'list',
    setView: (view) => set({ view }),
}));
