"use server";

import { db } from "@/db";
import { favorite } from "@/db/schemas/favorite-db-schema";
import { tour } from "@/db/schemas/tour-db-schema";
import { view } from "@/db/schemas/view-db-schema";
import { handleError } from "@/lib/api/response";
import { AppError, ok } from "@/lib/api/result";
import { requireSession } from "@/lib/auth/require-session";
import { FilterParams } from "../types";
import { LISTING_ORDER_BY } from "../services/properties-order-by";
import { eq } from "drizzle-orm";

const LIMIT = 6;

export const getListingByAgentUserId = async ({
  page,
  sort,
  propertyType,
  listing_type,
  status,
}: FilterParams) => {
  try {
    const session = await requireSession();

    const listingType =
      listing_type === "rent" || listing_type === "sale"
        ? listing_type
        : undefined;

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

    const listings = db.query.listing.findMany({
      where: {
        property: {
          ...(propertyType ? { propertyType: { slug: propertyType } } : {}),
          propertyMember: { userId: foundAgent.userId, role: "agent" },
        },
        ...(listingType ? { listing_type: listingType } : {}),
        ...(status ? { status } : {}),
      },
      orderBy: LISTING_ORDER_BY[sort],
      limit: LIMIT,
      offset: (page - 1) * LIMIT,
      columns: {
        id: true,
        propertyId: true,
        title: true,
        status: true,
        price: true,
        sold_at: true,
        sold_price: true,
        listing_type: true,
      },
      with: {
        listingStepProgress: { columns: { id: true, stepId: true } },
        featuredListing: { columns: { id: true } },
        property: {
          columns: { id: true },
          with: {
            media: { where: { isPrimary: true }, columns: { url: true } },
          },
          extras: {
            favoriteCount: (p) =>
              db.$count(favorite, eq(favorite.propertyId, p.id)),
            viewCount: (p) => db.$count(view, eq(view.propertyId, p.id)),
            queryCount: (p) => db.$count(tour, eq(tour.propertyId, p.id)),
          },
        },
      },
    });

    const totalCount = db.query.listing.findMany({
      where: {
        property: {
          ...(propertyType ? { propertyType: { slug: propertyType } } : {}),
          propertyMember: { userId: foundAgent.userId, role: "agent" },
        },
        ...(listingType ? { listing_type: listingType } : {}),
        ...(status ? { status } : {}),
      },
    });

    const [listingLists, listingsCount] = await Promise.all([
      listings,
      totalCount,
    ]);

    return ok({ items: listingLists, total: listingsCount.length });
  } catch (error) {
    return handleError(error);
  }
};
