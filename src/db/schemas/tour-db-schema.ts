import {
    pgEnum,
    pgTable,
    uuid,
    text,
    timestamp,
    index,
    boolean,
    date,
    time,
} from 'drizzle-orm/pg-core';
import { user } from './user-db-schema';
import { property } from './property-db-schema';

export const TourTypeEnum = pgEnum('tour_type_enum', ['virtual', 'in-person']);
export const tour = pgTable(
    'tour',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        agentUserId: uuid('agent_user_id').references(() => user.id, {
            onDelete: 'cascade',
        }),
        userId: uuid('user_id').references(() => user.id, {
            onDelete: 'cascade',
        }),
        propertyId: uuid('property_id').references(() => property.id, {
            onDelete: 'cascade',
        }),

        tour_type: TourTypeEnum('tour_type').default('in-person'),
        name: text('name'),
        phone: text('phone'),
        note: text('note'),

        date: date('date'),
        startTime: time('start_time'),
        endTime: time('end_time'),

        isCancelled: boolean('is_cancelled').default(false),

        virtual_link: text('virtual_link'),

        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at')
            .$onUpdate(() => new Date())
            .notNull(),
    },
    (t) => [index('tour_property_idx').on(t.id, t.propertyId)],
);

export type tourType = typeof tour.$inferSelect;
