"use server";

import { propertyMember } from "@/db/schemas/property-member-db-schema";
import { requireSession } from "@/lib/auth/require-session";
import { listing } from "@/db/schemas/listing-db-schema";
import { handleError } from "@/lib/api/response";
import { AppError, ok } from "@/lib/api/result";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";

export const deleteListingById = async ({
  id,
  propertyId,
}: {
  id: string;
  propertyId: string;
}) => {
  try {
    if (!id) throw new AppError("BAD_REQUEST", "Listing id not found");

    const session = await requireSession();

    const agent = await db.query.agent.findFirst({
      where: { userId: session.user.id },
    });

    if (!agent)
      throw new AppError(
        "UNAUTHORIZED",
        "Your not allowed to perform this action",
      );

    const [deleteListing] = await db.transaction(async (tx) => {
      await tx
        .delete(propertyMember)
        .where(
          and(
            eq(propertyMember.propertyId, propertyId),
            eq(propertyMember.userId, agent.userId),
          ),
        );
      return await tx
        .delete(listing)
        .where(and(eq(listing.agentId, agent.id), eq(listing.id, id)))
        .returning({ id: listing.id });
    });

    return ok(deleteListing);
  } catch (error) {
    return handleError(error);
  }
};
