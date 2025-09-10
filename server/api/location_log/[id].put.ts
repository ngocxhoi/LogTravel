import { eq } from "drizzle-orm";
import db from "~~/lib/drizzle";
import { locationLog } from "~~/lib/drizzle/db/location-log";

export default defineEventHandler(async (event) => {
  const id = event.context.params?.id as string;
  const body = await readBody(event);

  const data = await db
    .update(locationLog)
    .set({ ...body, updatedAt: new Date() })
    .where(eq(locationLog.id, Number(id)))
    .returning()
    .then((rows) => rows[0]);

  return { message: "Location log updated successfully", log: data };
});
