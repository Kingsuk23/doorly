"use server";

import { db } from "@/db";
import { listing } from "@/db/schemas/listing-db-schema";
import { handleError } from "@/lib/api/response";
import { AppError, ok } from "@/lib/api/result";
import {
  partialListingFormInput,
  partialListingFormSchema,
} from "../schemas/zod-listings-schema";
import { listingStepProgress } from "@/db/schemas/listing-step-progress-db-schema";
import { listingFormStepId } from "../constants/listing-forms-steps";
import { eq } from "drizzle-orm";
import { requireSession } from "@/lib/auth/require-session";
import { auth } from "@/lib/auth/auth";

export const getListingById = async (id: string) => {
  try {
    if (!id) throw new AppError("BAD_REQUEST", "Listing id not found");

    const foundListing = await db.query.listing.findFirst({
      where: { id },
      with: {
        property: {
          columns: { livingAreaSqft: true, lotSizeSqft: true },
        },
      },
    });

    return ok(foundListing);
  } catch (error) {
    return handleError(error);
  }
};

export const updateListing = async ({
  listingId,
  stepId,
  body,
}: {
  body: partialListingFormInput;
  listingId: string;
  stepId: listingFormStepId;
}) => {
  try {
    if (!listingId || !stepId)
      throw new AppError("BAD_REQUEST", "Listing id or step not found");

    const { user } = await requireSession();
    const { error } = await auth.api.userHasPermission({
      body: {
        userId: user.id,
        permissions: {
          listing: ["update"],
        },
      },
    });

    if (error) {
      throw new AppError(
        "BAD_REQUEST",
        "Your are not allowed to perform this action",
      );
    }

    const { price, price_per_sqft, ...rest } =
      partialListingFormSchema.parse(body);

    const update = await db.transaction(async (tx) => {
      const [updataListing] = await tx
        .update(listing)
        .set({
          ...rest,
          ...(price !== undefined && { price: String(price) }),
          ...(price_per_sqft !== undefined && {
            price_per_sqft: String(price_per_sqft),
          }),
        })
        .where(eq(listing.id, listingId))
        .returning({ id: listing.id });

      await tx
        .update(listingStepProgress)
        .set({ stepId })
        .where(eq(listingStepProgress.listingId, listingId));

      return updataListing;
    });

    return ok(update);
  } catch (error) {
    return handleError(error);
  }
};
