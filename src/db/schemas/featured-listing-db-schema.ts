import { check, index, pgTable, timestamp, uuid } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';
import { listing } from './listing-db-schema';

export const featuredListing = pgTable(
    'featured_listing',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        listingId: uuid('listing_id')
            .references(() => listing.id, { onDelete: 'cascade' })
            .notNull()
            .unique(),
        start_date: timestamp('start_date', { withTimezone: true }).notNull(),
        end_date: timestamp('end_date', { withTimezone: true }).notNull(),

        createdAt: timestamp('created_at', { withTimezone: true })
            .notNull()
            .defaultNow(),
        updatedAt: timestamp('updated_at', { withTimezone: true })
            .notNull()
            .defaultNow()
            .$onUpdate(() => new Date()),
    },
    (t) => [
        index('featured_listings_listing_idx').on(t.listingId),
        index('featured_listing_dates_idx').on(t.start_date, t.end_date),
        check(
            'featured_listing_dates_check',
            sql`${t.end_date} > ${t.start_date}`,
        ),
    ],
);

export type featuredListingType = typeof featuredListing.$inferSelect;
