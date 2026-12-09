import { asc, desc, SQL } from 'drizzle-orm';
import { listing } from '@/db/schemas/listing-db-schema';
import { property } from '@/db/schemas/property-db-schema';
import { SortValue } from '../constants/sort';

export const ORDER_BY = {
    newest: [desc(listing.createdAt), desc(listing.id)],
    oldest: [asc(listing.createdAt), asc(listing.id)],
    price_asc: [asc(listing.price), asc(listing.id)],
    price_desc: [desc(listing.price), desc(listing.id)],
    bedrooms_desc: [desc(property.bedrooms), desc(listing.id)],
    area_desc: [desc(property.livingAreaSqft), desc(listing.id)],
} satisfies Record<SortValue, SQL[]>;
