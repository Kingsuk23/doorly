"use server";

import { db } from "@/db";
import { address } from "@/db/schemas/address-db-schema";
import { favorite } from "@/db/schemas/favorite-db-schema";
import { listing } from "@/db/schemas/listing-db-schema";
import { city } from "@/db/schemas/location-db-schema";
import { media } from "@/db/schemas/media-db-schema";
import { property } from "@/db/schemas/property-db-schema";
import { handleError } from "@/lib/api/response";
import { ok } from "@/lib/api/result";
import { requireSession } from "@/lib/auth/require-session";
import { and, eq } from "drizzle-orm";

export const getAllFavoritesByUserId = async () => {
  try {
    const { user } = await requireSession();

    const favoritesProperties = await db
      .select({
        thumbnail: media.thumbnailUrl,
        streetAddress: address.streetLine1,
        city: city.name,
        id: favorite.id,
        propertyId: property.id,
        bed: property.bedrooms,
        bath: property.bathrooms,
        area_size: property.livingAreaSqft,
        title: listing.title,
        price: listing.price,
      })
      .from(favorite)
      .innerJoin(property, eq(property.id, favorite.propertyId))
      .leftJoin(listing, eq(listing.propertyId, property.id))
      .leftJoin(address, eq(address.id, property.addressId))
      .leftJoin(city, eq(city.id, address.cityId))

      .leftJoin(
        media,
        and(eq(media.propertyId, property.id), eq(media.isPrimary, true)),
      )
      .where(eq(favorite.userId, user.id));

    return ok(favoritesProperties);
  } catch (error) {
    return handleError(error);
  }
};
