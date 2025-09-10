import { eq } from "drizzle-orm";
import db from "~~/lib/drizzle";
import { location } from "~~/lib/drizzle/db/location";
import { locationLog } from "~~/lib/drizzle/db/location-log";

export default defineEventHandler(async (event) => {
  const id = event.context.params?.id as string;

  const locationId = await db
    .select()
    .from(locationLog)
    .where(eq(locationLog.id, Number(id)))
    .then((rows) => rows[0].locationId);

  const location_log = await db
    .select()
    .from(locationLog)
    .where(eq(locationLog.locationId, locationId))
    .orderBy(locationLog.startedAt);

  return location_log;
});
