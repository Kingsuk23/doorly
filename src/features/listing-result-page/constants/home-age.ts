const HOME_AGE = [
    { label: '1 year', value: 1 },
    { label: '3 years', value: 3 },
    { label: '5 years', value: 5 },
    { label: '10 years', value: 10 },
    { label: '15 years', value: 15 },
    { label: '20 years', value: 20 },
    { label: '25 years', value: 25 },
    { label: '30 years', value: 30 },
    { label: '50 years', value: 50 },
    { label: '75 years', value: 75 },
    { label: '100 years', value: 100 },
];

export const MIN_HOME_AGE = [
    { label: 'No min', value: null },
    ...HOME_AGE,
] as const;

export const MAX_HOME_AGE = [
    { label: 'No max', value: null },
    ...HOME_AGE,
] as const;
