"use server";

import { db } from "@/db";
import { tour } from "@/db/schemas/tour-db-schema";
import { handleError } from "@/lib/api/response";
import { AppError, ok } from "@/lib/api/result";
import { requireSession } from "@/lib/auth/require-session";
import { eq } from "drizzle-orm";

export const getAgentTour = async () => {
  try {
    const session = await requireSession();

    if (session.user.role !== "agent") {
      throw new AppError("FORBIDDEN", "Only agents can perform this action.");
    }

    const foundAgent = await db.query.agent.findFirst({
      where: { userId: session.user.id },
    });

    if (!foundAgent) {
      throw new AppError(
        "NOT_FOUND",
        "Agent profile not found for this account.",
      );
    }

    const tours = await db.query.tour.findMany({
      where: { agentUserId: foundAgent.userId },

      orderBy: { createdAt: "desc", id: "desc" },
    });

    return ok(tours);
  } catch (error) {
    return handleError(error);
  }
};

export const canalledTour = async ({ id }: { id: string }) => {
  try {
    if (!id) throw new AppError("BAD_REQUEST", "Id is missing");

    const session = await requireSession();

    if (session.user.role !== "agent") {
      throw new AppError("FORBIDDEN", "Only agents can perform this action.");
    }

    const foundAgent = await db.query.agent.findFirst({
      where: { userId: session.user.id },
    });

    if (!foundAgent) {
      throw new AppError(
        "NOT_FOUND",
        "Agent profile not found for this account.",
      );
    }

    const [updateTour] = await db
      .update(tour)
      .set({
        isCancelled: true,
      })
      .where(eq(tour.id, id))
      .returning({ id: tour.id });

    return ok(updateTour);
  } catch (error) {
    return handleError(error);
  }
};
