import db from "~~/lib/drizzle";
import { locationLog } from "~~/lib/drizzle/db/location-log";

export default defineEventHandler(async (event) => {
  const location_id = event.context.params?.location_id as string;
  const body = await readBody(event);
  const userId = event.context.userId;

  const data = await db
    .insert(locationLog)
    .values({ ...body, locationId: Number(location_id), userId })
    .returning()
    .then((rows) => rows[0]);

  return { message: "Location log added successfully", log: data };
});
