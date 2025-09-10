import { relations } from "drizzle-orm";
import {
  pgTable,
  text,
  integer,
  real,
  timestamp,
  date,
} from "drizzle-orm/pg-core";

import { user } from "./auth";
import { location } from "./location";
import { locationLogImage } from "./location-log-image";

export const locationLog = pgTable("location_log", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: text("name").notNull(),
  description: text("description"),
  startedAt: date("started_at").notNull(),
  endedAt: date("ended_at").notNull(),
  lat: real("lat").notNull(),
  long: real("long").notNull(),
  locationId: integer("location_id")
    .notNull()
    .references(() => location.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
});

export const locationLogRelations = relations(locationLog, ({ one, many }) => ({
  location: one(location, {
    fields: [locationLog.locationId],
    references: [location.id],
  }),
  images: many(locationLogImage),
}));

export type LocationLogSelectType = typeof locationLog.$inferSelect;
export type LocationLogInsertType = typeof locationLog.$inferInsert;
