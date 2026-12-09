const ACRE_SQFT = 43560;

const LOT_SIZES = [
    { label: '2,000 sqft', value: 2000 },
    { label: '3,000 sqft', value: 3000 },
    { label: '4,000 sqft', value: 4000 },
    { label: '5,000 sqft', value: 5000 },
    { label: '7,500 sqft', value: 7500 },
    { label: '0.25 acre', value: 0.25 * ACRE_SQFT },
    { label: '0.50 acre', value: 0.5 * ACRE_SQFT },
    { label: '1 acre', value: 1 * ACRE_SQFT },
    { label: '2 acres', value: 2 * ACRE_SQFT },
    { label: '5 acres', value: 5 * ACRE_SQFT },
    { label: '10 acres', value: 10 * ACRE_SQFT },
    { label: '15 acres', value: 15 * ACRE_SQFT },
    { label: '20 acres', value: 20 * ACRE_SQFT },
    { label: '50 acres', value: 50 * ACRE_SQFT },
    { label: '100 acres', value: 100 * ACRE_SQFT },
] as const;

export const MIN_LOT_SIZE_OPTIONS = [
    { label: 'No min', value: null },
    ...LOT_SIZES,
] as const;

export const MAX_LOT_SIZE_OPTIONS = [
    { label: 'No max', value: null },
    ...LOT_SIZES,
] as const;
