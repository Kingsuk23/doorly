"use server";

import { db } from "@/db";
import { tour } from "@/db/schemas/tour-db-schema";
import { handleError } from "@/lib/api/response";
import { ok } from "@/lib/api/result";
import { requireSession } from "@/lib/auth/require-session";
import { eq } from "drizzle-orm";

export const getAllToursByUserId = async () => {
  try {
    const { user } = await requireSession();

    const bookTour = await db
      .select()
      .from(tour)
      .where(eq(tour.userId, user.id));

    return ok(bookTour);
  } catch (error) {
    return handleError(error);
  }
};
