import {
    date,
    index,
    numeric,
    pgEnum,
    pgTable,
    timestamp,
    uuid,
} from 'drizzle-orm/pg-core';
import { property } from './property-db-schema';

export const saleEventEnum = pgEnum('sale_event', [
    'listed',
    'price_changed',
    'pending',
    'sold',
    'delisted',
    'relisted',
]);

export const saleHistory = pgTable(
    'sale_history',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        event_date: date('event_date').notNull(),
        event: saleEventEnum('event').notNull(),
        price: numeric('price', { precision: 10, scale: 2 }),
        price_per_sqft: numeric('price_per_sqft', { precision: 10, scale: 2 }),

        propertyId: uuid('property_id')
            .references(() => property.id, {
                onDelete: 'cascade',
            })
            .notNull(),

        createdAt: timestamp('created_at', { withTimezone: true })
            .notNull()
            .defaultNow(),
        updatedAt: timestamp('updated_at', { withTimezone: true })
            .notNull()
            .defaultNow()
            .$onUpdate(() => new Date()),
    },
    (t) => [
        index('sale_history_property_date_idx').on(t.propertyId, t.event_date),
    ],
);

export type saleHistoryType = typeof saleHistory.$inferSelect;
