import { eq } from "drizzle-orm";
import db from "~~/lib/drizzle";
import { location } from "~~/lib/drizzle/db/location";
import { locationLog } from "~~/lib/drizzle/db/location-log";

export default defineEventHandler(async (event) => {
  const { slug } = event.context.params as { slug: string };

  const locations = await db
    .select()
    .from(location)
    .where(eq(location.slug, slug))
    .then((rows) => rows[0]);

  const location_log = await db
    .select()
    .from(locationLog)
    .where(eq(locationLog.locationId, locations.id))
    .orderBy(locationLog.startedAt);

  return { location: locations, location_log: location_log };
});
