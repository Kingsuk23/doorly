"use server";

import { db } from "@/db";
import { favorite } from "@/db/schemas/favorite-db-schema";
import { handleError } from "@/lib/api/response";
import { AppError, ok } from "@/lib/api/result";
import { auth } from "@/lib/auth/auth";
import { requireSession } from "@/lib/auth/require-session";
import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export const LikeProperty = async (propertyId: string | null) => {
  try {
    if (!propertyId)
      throw new AppError("BAD_REQUEST", "Property id is not found");

    const session = await requireSession();

    const { error } = await auth.api.userHasPermission({
      body: {
        userId: session.user.id,
        permissions: {
          like: ["create"],
        },
      },
    });

    if (error) {
      throw new AppError(
        "BAD_REQUEST",
        "Your are not allowed to perform this action",
      );
    }

    const [favoriteId] = await db
      .insert(favorite)
      .values({
        propertyId,
        userId: session.user.id,
      })
      .onConflictDoNothing({
        target: [favorite.userId, favorite.propertyId],
      })
      .returning({ id: favorite.id });

    revalidatePath("/listings/search/[query]", "page");

    return ok(favoriteId);
  } catch (error) {
    return handleError(error);
  }
};

export const RemoveLikeProperty = async (propertyId: string | null) => {
  try {
    if (!propertyId)
      throw new AppError("BAD_REQUEST", "Property id is not found");

    const session = await requireSession();
    const { error } = await auth.api.userHasPermission({
      body: {
        userId: session.user.id,
        permissions: {
          like: ["create"],
        },
      },
    });

    if (error) {
      throw new AppError(
        "BAD_REQUEST",
        "Your are not allowed to perform this action",
      );
    }
    await db
      .delete(favorite)
      .where(
        and(
          eq(favorite.userId, session.user.id),
          eq(favorite.propertyId, propertyId),
        ),
      );

    revalidatePath("/listings/search/[query]", "page");

    return ok(null);
  } catch (error) {
    return handleError(error);
  }
};
