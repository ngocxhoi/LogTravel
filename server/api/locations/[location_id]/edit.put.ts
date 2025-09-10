import { eq } from "drizzle-orm";
import db from "~~/lib/drizzle";
import { location } from "~~/lib/drizzle/db/location";

export default defineEventHandler(async (event) => {
  const { location_id } = event.context.params as { location_id: string };
  const body = await readBody(event);

  const locationUpdated = await db
    .update(location)
    .set({
      ...body,
      id: undefined,
      createdAt: undefined,
      updatedAt: new Date(),
    })
    .where(eq(location.id, Number(location_id)))
    .returning();

  return {
    location: locationUpdated[0],
  };
});
