import db from "~~/lib/drizzle";
import { location, LocationSelectType } from "~~/lib/drizzle/db/location";
import { ApiResponse } from "~~/shared/types";

export default defineEventHandler(
  async (event): Promise<ApiResponse<LocationSelectType[]>> => {
    const locations = await db.select().from(location);

    return {
      message: "Locations retrieved successfully",
      data: locations,
    };
  }
);
