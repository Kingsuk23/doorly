interface OptionType {
    label: string;
    value: string | number;
}

const PROPERTY_TYPES = [
    { label: 'Studio', value: 'studio' },
    { label: 'Land', value: 'land' },
    { label: 'Commercial', value: 'commercial' },
    { label: 'Town house', value: 'townhouse' },
    { label: 'Condo', value: 'condo' },
    { label: 'Duplex', value: 'duplex' },
    { label: 'House', value: 'house' },
    { label: 'Villa', value: 'villa' },
    { label: 'Apartment', value: 'apartment' },
    { label: 'Single-family', value: 'single-family' },
    { label: 'Multi-family', value: 'Multi-family' },
] as const satisfies readonly OptionType[];

export const PROPERTY_TYPE_FILTER_OPTIONS = [
    { label: 'All properties', value: '' },
    ...PROPERTY_TYPES,
] as const;
