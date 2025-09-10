import { eq } from "drizzle-orm";
import db from "~~/lib/drizzle";
import { locationLog } from "~~/lib/drizzle/db/location-log";

export default defineEventHandler(async (event) => {
  const location_id = event.context.params?.location_id as string;
  const body = await readBody(event);

  const data = await db
    .update(locationLog)
    .set({ ...body })
    .where(eq(locationLog.id, Number(location_id)))
    .returning();

  console.log(data);

  return { message: "Location log updated successfully", log: data };
});
