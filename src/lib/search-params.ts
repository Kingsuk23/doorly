import { PROPERTY_TYPE_FILTER_OPTIONS } from '@/features/home/hero/constants/property-types';
import {
    parseAsInteger,
    parseAsStringEnum,
    inferParserType,
    createSerializer,
    createLoader,
    parseAsStringLiteral,
    parseAsArrayOf,
    parseAsString,
} from 'nuqs/server';
import { SORT_OPTIONS } from '../features/listing-result-page/constants/sort';

export const PROPERTY_TYPE_VALUES = PROPERTY_TYPE_FILTER_OPTIONS.map(
    (o) => o.value,
);

export const searchParams = {
    property_type: parseAsStringEnum(PROPERTY_TYPE_VALUES).withDefault(''),
    min_price: parseAsInteger.withDefault(0),
    max_price: parseAsInteger.withDefault(10000000),
    page: parseAsInteger.withDefault(1),
    sort: parseAsStringLiteral(SORT_OPTIONS.map((o) => o.value)).withDefault(
        'newest',
    ),
    bedrooms: parseAsInteger.withDefault(0),
    bathrooms: parseAsInteger.withDefault(0),
    listing_type: parseAsStringEnum(['sale', 'rent']).withDefault('sale'),
    min_living_area: parseAsInteger,
    max_living_area: parseAsInteger,
    min_lot_size: parseAsInteger,
    max_lot_size: parseAsInteger,
    min_home_age: parseAsInteger,
    max_home_age: parseAsInteger,
    garage: parseAsInteger.withDefault(0),
    stories: parseAsInteger.withDefault(0),
    interiors: parseAsArrayOf(parseAsString).withDefault([]),
    exteriors: parseAsArrayOf(parseAsString).withDefault([]),
    views: parseAsArrayOf(parseAsString).withDefault([]),
    day_on_platform: parseAsInteger,
};

export const loadSearchParams = createLoader(searchParams);

export const serialize = createSerializer(searchParams, {
    clearOnDefault: true,
});

export type SearchFilters = inferParserType<typeof searchParams>;
