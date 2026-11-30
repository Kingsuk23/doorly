import { PROPERTY_TYPE_FILTER_OPTIONS } from '@/features/search/constants/property-types';
import {
    parseAsInteger,
    parseAsStringEnum,
    inferParserType,
    createSerializer,
    createLoader,
    parseAsStringLiteral,
} from 'nuqs/server';
import { SORT_OPTIONS } from '../listings/constants/sort';

const PROPERTY_TYPE_VALUES = PROPERTY_TYPE_FILTER_OPTIONS.map((o) => o.value);

export const searchParams = {
    property_type: parseAsStringEnum(PROPERTY_TYPE_VALUES).withDefault(''),
    min_price: parseAsInteger.withDefault(0),
    mix_price: parseAsInteger.withDefault(1000000),
    page: parseAsInteger.withDefault(1),
    sort: parseAsStringLiteral(SORT_OPTIONS.map((o) => o.value)).withDefault(
        'newest',
    ),
};

export const loadSearchParams = createLoader(searchParams);

export const serialize = createSerializer(searchParams, {
    clearOnDefault: true,
});

export type SearchFilters = inferParserType<typeof searchParams>;
