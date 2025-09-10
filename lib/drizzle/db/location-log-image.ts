import { pgTable, integer, text, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

import { user } from "./auth";
import { locationLog } from "./location-log";

export const locationLogImage = pgTable("location_log_image", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  key: text("key").notNull(),
  locationLogId: integer("location_log_id")
    .notNull()
    .references(() => locationLog.id, { onDelete: "cascade" }),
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

export const locationLogImageRelations = relations(
  locationLogImage,
  ({ one }) => ({
    locationLog: one(locationLog, {
      fields: [locationLogImage.locationLogId],
      references: [locationLog.id],
    }),
  })
);
