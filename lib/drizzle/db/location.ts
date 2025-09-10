import {
  pgTable,
  text,
  real,
  integer,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

import { user } from "./auth";
import { locationLog } from "./location-log";

export const location = pgTable(
  "location",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description"),
    lat: real("lat").notNull(),
    long: real("long").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at")
      .$defaultFn(() => /* @__PURE__ */ new Date())
      .notNull(),
    updatedAt: timestamp("updated_at")
      .$defaultFn(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (t) => [unique().on(t.name, t.userId)]
);

export const locationRelations = relations(location, ({ many }) => ({
  locationLogs: many(locationLog),
}));

export type LocationSelectType = typeof location.$inferSelect;
export type LocationInsertType = typeof location.$inferInsert;
