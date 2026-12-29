import { pgTable, uuid, text, timestamp } from "drizzle-orm/pg-core";
import { user } from "./user-db-schema";

export const saveSearch = pgTable("save_search", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .references(() => user.id, { onDelete: "cascade" })
    .notNull(),
  url: text("url").notNull(),
  title: text("title").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
