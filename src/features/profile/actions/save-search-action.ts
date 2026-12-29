import { db } from "@/db";
import { saveSearch } from "@/db/schemas/save-search-db-schema";
import { handleError } from "@/lib/api/response";
import { ok } from "@/lib/api/result";
import { requireSession } from "@/lib/auth/require-session";
import { eq } from "drizzle-orm";

export const saveSearchByUserId = async () => {
  try {
    const { user } = await requireSession();

    const saveSearches = await db
      .select({
        id: saveSearch.id,
        url: saveSearch.url,
        createdAt: saveSearch.createdAt,
        title: saveSearch.title,
      })
      .from(saveSearch)
      .where(eq(saveSearch.userId, user.id));

    return ok(saveSearches);
  } catch (error) {
    return handleError(error);
  }
};
