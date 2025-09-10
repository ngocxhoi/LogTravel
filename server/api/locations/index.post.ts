import { customAlphabet } from "nanoid";
import { and, eq } from "drizzle-orm";
import db from "~~/lib/drizzle";
import { location, LocationInsertType } from "~~/lib/drizzle/db/location";

export default defineEventHandler(async (event) => {
  const body = await readBody<LocationInsertType>(event);
  const userId = event.context.userId;

  if (!userId) {
    return sendError(
      event,
      createError({
        statusCode: 401,
        statusMessage: "Unauthorized",
        message: "You must be logged in to access this resource.",
      })
    );
  }

  const existingLocation = await db
    .select()
    .from(location)
    .where(and(eq(location.name, body.name), eq(location.userId, userId)))
    .then((rows) => rows[0]);
  if (existingLocation) {
    return sendError(
      event,
      createError({
        statusCode: 409,
        statusMessage: "Location already exists.",
      })
    );
  }

  const existingSlug = await db
    .select()
    .from(location)
    .where(eq(location.slug, body.slug))
    .then((rows) => rows[0]);
  if (existingSlug) {
    const nanoid = customAlphabet("1234567890abcdefghijklmnopqrstuvwxyz", 5);
    body.slug = `${body.slug}-${nanoid()}`;
  }

  const data = await db
    .insert(location)
    .values({
      ...body,
      userId,
    })
    .returning()
    .then((rows) => rows[0]);

  return Response.json({
    message: "Location has been added.",
    data,
  });
});
