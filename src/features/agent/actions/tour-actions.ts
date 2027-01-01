"use server";

import { db } from "@/db";
import { tour } from "@/db/schemas/tour-db-schema";
import { handleError } from "@/lib/api/response";
import { AppError, ok } from "@/lib/api/result";
import { auth } from "@/lib/auth/auth";
import { requireSession } from "@/lib/auth/require-session";
import { formatTime } from "@/lib/format-time";
import { inngest, tourCancelledEmail } from "@/lib/inngest/inngest-client";
import { format, parseISO } from "date-fns";
import { eq } from "drizzle-orm";

export const getAgentTour = async () => {
  try {
    const session = await requireSession();

    const { error } = await auth.api.userHasPermission({
      body: {
        userId: session.user.id,
        permissions: {
          book_tour: ["read"],
        },
      },
    });

    if (error) {
      throw new AppError(
        "BAD_REQUEST",
        "Your are not allowed to perform this action",
      );
    }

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

    const { error } = await auth.api.userHasPermission({
      body: {
        userId: session.user.id,
        permissions: {
          book_tour: ["cancel"],
        },
      },
    });

    if (error) {
      throw new AppError(
        "BAD_REQUEST",
        "Your are not allowed to perform this action",
      );
    }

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

    const updateTour = await db
      .update(tour)
      .set({
        isCancelled: true,
      })
      .where(eq(tour.id, id))
      .returning();

    const user = await db.query.user.findFirst({
      where: {
        id: updateTour.at(0)?.userId ?? "",
      },
    });

    const listing = await db.query.listing.findFirst({
      where: {
        propertyId: updateTour.at(0)?.propertyId ?? "",
      },
    });

    await inngest.send(
      tourCancelledEmail.create({
        date: format(parseISO(updateTour[0]?.date ?? ""), "EEE, MMM d, yyyy"),
        time: `${formatTime(updateTour[0]?.startTime ?? "")} – ${formatTime(updateTour[0]?.endTime ?? "")}`,
        propertyUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/listings/${updateTour[0]?.propertyId}`,
        propertyTitle: listing?.title ?? "",
        recipientName: user?.name ?? "",
        tourType: updateTour[0]?.tour_type ?? "in-person",
        virtualLink: updateTour[0]?.virtual_link,
        to: user?.email ?? "",
      }),
    );

    return ok(updateTour);
  } catch (error) {
    return handleError(error);
  }
};
