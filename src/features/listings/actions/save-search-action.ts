"use server";

import { db } from "@/db";
import { saveSearch } from "@/db/schemas/save-search-db-schema";
import { handleError } from "@/lib/api/response";
import { AppError, ok } from "@/lib/api/result";
import { auth } from "@/lib/auth/auth";
import { requireSession } from "@/lib/auth/require-session";

export const createSaveSearch = async (
  url: string | undefined,
  title: string,
) => {
  try {
    if (!url) throw new AppError("NOT_FOUND", "Save url is not found");

    const session = await requireSession();

    const { error } = await auth.api.userHasPermission({
      body: {
        userId: session.user.id,
        permissions: {
          save_search: ["create"],
        },
      },
    });

    if (error) {
      throw new AppError(
        "BAD_REQUEST",
        "Your are not allowed to perform this action",
      );
    }

    const [create] = await db
      .insert(saveSearch)
      .values({
        userId: session.user.id,
        url,
        title,
      })
      .returning({ id: saveSearch.id });

    return ok(create);
  } catch (error) {
    return handleError(error);
  }
};
