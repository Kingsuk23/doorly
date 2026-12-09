export const PROPERTY_TYPES: {
    label: string;
    value:
        | ''
        | 'studio'
        | 'land'
        | 'commercial'
        | 'townhouse'
        | 'condo'
        | 'duplex'
        | 'house'
        | 'villa'
        | 'apartment'
        | 'single-family'
        | 'multi-family';
}[] = [
    { label: 'All properties', value: '' },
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
    { label: 'Multi-family', value: 'multi-family' },
];
