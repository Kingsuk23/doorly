import { pgTable, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core';
import { property } from './property-db-schema';
import { user } from './user-db-schema';

export const favorite = pgTable(
    'favorites',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        propertyId: uuid('property_id')
            .references(() => property.id, { onDelete: 'cascade' })
            .notNull(),
        userId: uuid('user_id').references(() => user.id, {
            onDelete: 'cascade',
        }),
        createdAt: timestamp('created_at', { withTimezone: true })
            .notNull()
            .defaultNow(),
    },
    (t) => [
        uniqueIndex('favorites_user_property_uidx').on(t.userId, t.propertyId),
    ],
);
