import { eq } from "drizzle-orm";
import db from "~~/lib/drizzle";
import { locationLog } from "~~/lib/drizzle/db/location-log";

export default defineEventHandler(async (event) => {
  const id = event.context.params?.id as string;

  await db.delete(locationLog).where(eq(locationLog.id, Number(id)));

  return { message: "Location log deleted successfully" };
});
