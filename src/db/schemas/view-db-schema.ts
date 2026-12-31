import { date, pgTable, primaryKey, text, uuid } from "drizzle-orm/pg-core";
import { property } from "./property-db-schema";

export const view = pgTable(
  "view",
  {
    propertyId: uuid("property_id")
      .references(() => property.id, {
        onDelete: "cascade",
      })
      .notNull(),
    view_hash: text("view_hash").notNull(),
    viewDate: date("view_date").defaultNow().notNull(),
  },
  (t) => [primaryKey({ columns: [t.propertyId, t.view_hash, t.viewDate] })],
);
