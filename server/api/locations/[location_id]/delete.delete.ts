import { eq } from "drizzle-orm";
import db from "~~/lib/drizzle";
import { location } from "~~/lib/drizzle/db/location";

export default defineEventHandler(async (event) => {
  const { location_id } = event.context.params as { location_id: string };

  if (!location_id) {
    throw createError({
      statusCode: 400,
      statusMessage: "Location ID is required",
    });
  }

  await db.delete(location).where(eq(location.id, Number(location_id)));

  return {
    success: true,
  };
});
