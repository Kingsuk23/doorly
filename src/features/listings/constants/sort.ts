export const SORT_OPTIONS = [
    { label: 'Newest', value: 'newest' },
    { label: 'Oldest', value: 'oldest' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
    { label: 'Most Bedrooms', value: 'bedrooms_desc' },
    { label: 'Largest Area', value: 'area_desc' },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]['value'];
