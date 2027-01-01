"use server";

import { db } from "@/db";
import { featuredListing } from "@/db/schemas/featured-listing-db-schema";
import {
  featuredListingInput,
  featuredListingSchema,
} from "@/features/agent/schema/agent-zod-schema";
import { handleError } from "@/lib/api/response";
import { AppError, ok } from "@/lib/api/result";
import { auth } from "@/lib/auth/auth";
import { requireSession } from "@/lib/auth/require-session";
import { and, eq } from "drizzle-orm";

export const createFeatureListing = async ({
  body,
  listingId,
}: {
  listingId: string;
  body: featuredListingInput;
}) => {
  try {
    if (!listingId) throw new AppError("BAD_REQUEST", "Listing id not founded");

    const session = await requireSession();

    const { error } = await auth.api.userHasPermission({
      body: {
        userId: session.user.id,
        permissions: {
          feature_listing: ["create"],
        },
      },
    });

    if (error) {
      throw new AppError(
        "BAD_REQUEST",
        "Your are not allowed to perform this action",
      );
    }

    const agent = await db.query.agent.findFirst({
      where: { userId: session.user.id },
    });

    if (!agent)
      throw new AppError("UNAUTHORIZED", "You not a authorize person");

    const listing = await db.query.listing.findFirst({
      where: {
        id: listingId,
      },
    });

    if (!listing) throw new AppError("NOT_FOUND", "Invalid listing");

    const { end_date, start_date } = featuredListingSchema.parse(body);

    const [createdFeaturedListing] = await db
      .insert(featuredListing)
      .values({
        listingId,
        end_date,
        start_date,
      })
      .returning({ id: featuredListing.id });

    return ok(createdFeaturedListing);
  } catch (error) {
    return handleError(error);
  }
};
export const removeFeatureListing = async ({
  listingId,
  id,
}: {
  listingId: string;
  id: string;
}) => {
  try {
    if (!listingId) throw new AppError("BAD_REQUEST", "Listing id not founded");

    const session = await requireSession();

    const { error } = await auth.api.userHasPermission({
      body: {
        userId: session.user.id,
        permissions: {
          feature_listing: ["delete"],
        },
      },
    });

    if (error) {
      throw new AppError(
        "BAD_REQUEST",
        "Your are not allowed to perform this action",
      );
    }

    const agent = await db.query.agent.findFirst({
      where: { userId: session.user.id },
    });

    if (!agent)
      throw new AppError("UNAUTHORIZED", "You not a authorize person");

    const listing = await db.query.listing.findFirst({
      where: {
        id: listingId,
      },
    });

    if (!listing) throw new AppError("NOT_FOUND", "Invalid listing");

    const [deleteFeaturedListing] = await db
      .delete(featuredListing)
      .where(
        and(
          eq(featuredListing.id, id),
          eq(featuredListing.listingId, listingId),
        ),
      )
      .returning({ id: featuredListing.id });

    return ok(deleteFeaturedListing);
  } catch (error) {
    return handleError(error);
  }
};
