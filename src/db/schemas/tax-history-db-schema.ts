import {
    check,
    integer,
    numeric,
    pgTable,
    timestamp,
    uniqueIndex,
    uuid,
} from 'drizzle-orm/pg-core';
import { property } from './property-db-schema';
import { sql } from 'drizzle-orm';

export const taxHistory = pgTable(
    'tax_history',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        propertyId: uuid('property_id')
            .references(() => property.id, { onDelete: 'cascade' })
            .notNull(),

        year: integer('year').notNull(),
        tax: numeric('tax', { precision: 14, scale: 2 }).notNull(),
        landValue: numeric('land_value', { precision: 14, scale: 2 }),
        improvementValue: numeric('improvement_value', {
            precision: 14,
            scale: 2,
        }),

        createdAt: timestamp('created_at', { withTimezone: true })
            .notNull()
            .defaultNow(),
        updatedAt: timestamp('updated_at', { withTimezone: true })
            .notNull()
            .defaultNow()
            .$onUpdate(() => new Date()),
    },
    (t) => [
        uniqueIndex('tax_history_property_year_uidx').on(t.propertyId, t.year),
        check('tax_history_year_chk', sql`${t.year} between 1900 and 2100`),
    ],
);

export type taxHistoryType = typeof taxHistory.$inferSelect;
