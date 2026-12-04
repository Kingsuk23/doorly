import {
    boolean,
    check,
    date,
    index,
    pgTable,
    text,
    time,
    timestamp,
    uuid,
} from 'drizzle-orm/pg-core';
import { listing } from './listing-db-schema';
import { sql } from 'drizzle-orm';

export const openHouse = pgTable(
    'open_house',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        listingId: uuid('listing_id').references(() => listing.id, {
            onDelete: 'cascade',
        }),

        date: date('date').notNull(),
        startTime: time('start_time').notNull(),
        endTime: time('end_time').notNull(),

        note: text('note'),
        isCancelled: boolean('is_cancelled').notNull().default(false),

        createdAt: timestamp('created_at', { withTimezone: true })
            .notNull()
            .defaultNow(),
    },
    (t) => [
        index('open_house_listing_idx').on(t.listingId),
        index('open_house_date_idx').on(t.date),
        check('open_houses_time_chk', sql`${t.endTime}>${t.startTime}`),
    ],
);

export type openHouseType = typeof openHouse.$inferSelect;
