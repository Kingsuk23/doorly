"use server";

import { headers } from "next/headers";

import { property } from "@/db/schemas/property-db-schema";
import { and, asc, eq, lte, ne, sql } from "drizzle-orm";
import { address } from "@/db/schemas/address-db-schema";
import { listing } from "@/db/schemas/listing-db-schema";
import { media } from "@/db/schemas/media-db-schema";
import { checkLimiter } from "@/lib/check-limiter";
import { handleError } from "@/lib/api/response";
import { AppError, ok } from "@/lib/api/result";
import { auth } from "@/lib/auth/auth";
import { db } from "@/db";
import { favorite } from "@/db/schemas/favorite-db-schema";
import { view } from "@/db/schemas/view-db-schema";
import { connection } from "next/server";
import { createHmac } from "node:crypto";

export const getPropertyById = async (id: string) => {
  try {
    const { success } = await checkLimiter("getPropertyById");

    if (!success) {
      throw new AppError("RATE_LIMITED", "Too Many request. Try again later");
    }

    if (!id) throw new AppError("BAD_REQUEST", "Id not found");

    const session = await auth.api.getSession({
      headers: await headers(),
    });

    const userId = session?.user.id;

    const foundProperty = await db.query.property.findFirst({
      where: { id },
      with: {
        tour: {
          where: { isCancelled: true },
          columns: { startTime: true, date: true },
        },
        media: true,
        listing: { with: { openHouse: true } },
        address: {
          with: {
            city: { with: { state: true } },
            postalCode: true,
          },
        },
        propertyMember: {
          where: { role: "agent" },
          limit: 1,
          with: {
            user: { with: { agent: { with: { broker: true } } } },
          },
        },
        saleHistory: true,
        taxHistory: true,
        propertyFeatures: {
          with: { feature: { with: { category: true } } },
        },
        propertyType: true,
        ...(userId && {
          favorite: { where: { userId } },
        }),
      },
      extras: {
        favoriteCount: (p) =>
          db.$count(favorite, eq(favorite.propertyId, p.id)),
        viewCount: (p) => db.$count(view, eq(view.propertyId, p.id)),
      },
    });

    return ok(foundProperty);
  } catch (error) {
    return handleError(error);
  }
};

export const recommendedProperty = async (
  lat: number | null | undefined,
  lng: number | null | undefined,
  currentListingId: string,
) => {
  try {
    if (!lat || !lng) throw new AppError("BAD_REQUEST", "Invalid params");

    const distanceKm = sql<number>`
  6371 * acos(
    least(1, greatest(-1,
      cos(radians(${lat})) * cos(radians(${address.latitude}))
      * cos(radians(${address.longitude}) - radians(${lng}))
      + sin(radians(${lat})) * sin(radians(${address.latitude}))
    ))
  )
`;

    const recommended = await db
      .select({
        id: listing.id,
        title: listing.title,
        price: listing.price,
        imageUrl: media.url,
        beds: property.bedrooms,
        beths: property.bathrooms,
        area_size: property.livingAreaSqft,
        street_address: address.streetLine1,
      })
      .from(listing)
      .innerJoin(property, eq(property.id, listing.propertyId))
      .innerJoin(address, eq(address.id, property.addressId))
      .leftJoin(
        media,
        and(
          eq(media.propertyId, property.id),
          eq(media.listingId, listing.id),
          eq(media.isPrimary, true),
        ),
      )
      .where(
        and(
          eq(listing.status, "active"),
          ne(listing.id, currentListingId),
          lte(distanceKm, 5),
        ),
      )
      .orderBy(asc(listing.price))
      .limit(20);

    return ok(recommended);
  } catch (error) {
    return handleError(error);
  }
};

export const registerView = async (id: string) => {
  try {
    await connection();

    const header = await headers();

    const ip =
      header.get("x-forwarded-for")?.split(",")[0].trim() ||
      header.get("x-real-ip");

    if (!ip || !id) {
      throw new AppError("BAD_REQUEST", "Require parameters missing");
    }

    const ipHash = createHmac("sha256", process.env.SECRET_SALT!)
      .update(ip)
      .digest("hex");

    const viewed = await db.query.view.findFirst({
      where: {
        view_hash: ipHash,
      },
    });

    if (viewed) {
      return ok(viewed);
    }

    const newViewer = await db
      .insert(view)
      .values({
        propertyId: id,
        view_hash: ipHash,
      })
      .returning({ id: view.propertyId });

    return ok(newViewer);
  } catch (error) {
    return handleError(error);
  }
};
