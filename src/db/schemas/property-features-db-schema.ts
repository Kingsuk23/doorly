import {
    index,
    pgTable,
    primaryKey,
    timestamp,
    uuid,
} from 'drizzle-orm/pg-core';
import { property } from './property-db-schema';
import { feature } from './feature-db-schema';

export const propertyFeature = pgTable(
    'property_features',
    {
        propertyId: uuid('property_id')
            .references(() => property.id, { onDelete: 'cascade' })
            .notNull(),
        featureId: uuid('feature_id')
            .references(() => feature.id, { onDelete: 'cascade' })
            .notNull(),

        createdAt: timestamp('created_at', { withTimezone: true })
            .notNull()
            .defaultNow(),
    },
    (t) => [
        primaryKey({ columns: [t.propertyId, t.featureId] }),
        index('property_features_feature_idx').on(t.featureId),
    ],
);
