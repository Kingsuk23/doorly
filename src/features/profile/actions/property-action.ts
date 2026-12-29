"use server";

import { propertyStepProgress } from "@/db/schemas/property-step-progress-db-schema";
import { propertyMember } from "@/db/schemas/property-member-db-schema";
import { propertyType } from "@/db/schemas/property-type-db-schema";
import { requireSession } from "@/lib/auth/require-session";
import { property } from "@/db/schemas/property-db-schema";
import { and, count, eq, inArray, ne } from "drizzle-orm";
import { listing } from "@/db/schemas/listing-db-schema";
import { user } from "@/db/schemas/user-db-schema";
import { handleError } from "@/lib/api/response";
import { ok } from "@/lib/api/result";
import { db } from "@/db";
import { PROPERTY_ORDER_BY } from "../services/properties-order-by";
import { PropertySortValue } from "../constants/property-sort-option";
import { UserPropertyType } from "../types";

const LIMIT = 6;

export const getPropertyCount = async () => {
  try {
    const session = await requireSession();

    const [row] = await db
      .select({ value: count() })
      .from(propertyMember)
      .innerJoin(property, eq(property.id, propertyMember.propertyId))
      .where(
        and(
          eq(propertyMember.userId, session.user.id),
          eq(propertyMember.role, "owner"),
        ),
      )
      .limit(1);

    return ok(row.value);
  } catch (error) {
    return handleError(error);
  }
};

export const getPropertiesByUser = async ({
  page,
  sort,
  status,
  propertyType: filterPropertyType,
}: UserPropertyType) => {
  try {
    const session = await requireSession();

    const propertiesCount = db
      .select({
        total: count(),
      })
      .from(property)
      .innerJoin(
        propertyMember,
        and(
          eq(propertyMember.propertyId, property.id),
          eq(propertyMember.userId, session.user.id),
          eq(propertyMember.role, "owner"),
        ),
      )
      .innerJoin(
        propertyType,
        and(
          eq(propertyType.id, property.propertyTypeId),
          filterPropertyType
            ? eq(propertyType.slug, filterPropertyType)
            : undefined,
        ),
      )
      .leftJoin(
        propertyStepProgress,
        eq(propertyStepProgress.propertyId, property.id),
      )
      .where(status ? eq(property.releaseStatus, status) : undefined);

    const propertiesQuery = db
      .select({
        id: property.id,
        property_type: propertyType.name,
        status: property.releaseStatus,
        area_size: property.livingAreaSqft,
        created_at: property.createdAt,
        stepId: propertyStepProgress.stepId,
      })
      .from(property)
      .innerJoin(
        propertyMember,
        and(
          eq(propertyMember.propertyId, property.id),
          eq(propertyMember.userId, session.user.id),
          eq(propertyMember.role, "owner"),
        ),
      )
      .innerJoin(
        propertyType,
        and(
          eq(propertyType.id, property.propertyTypeId),
          filterPropertyType
            ? eq(propertyType.slug, filterPropertyType)
            : undefined,
        ),
      )
      .leftJoin(
        propertyStepProgress,
        eq(propertyStepProgress.propertyId, property.id),
      )
      .where(status ? eq(property.releaseStatus, status) : undefined)
      .orderBy(...PROPERTY_ORDER_BY[sort])
      .limit(LIMIT)
      .offset((page - 1) * LIMIT);

    const [properties, [{ total }]] = await Promise.all([
      propertiesQuery,
      propertiesCount,
    ]);

    if (properties.length === 0) return ok({ items: [], total });

    const agentRows = await db
      .select({
        propertyId: propertyMember.propertyId,
        userId: user.id,
        name: user.name,
        image: user.image,
        status: propertyMember.status,
      })
      .from(propertyMember)
      .innerJoin(user, eq(user.id, propertyMember.userId))
      .where(
        and(
          inArray(
            propertyMember.propertyId,
            properties.map((p) => p.id),
          ),
          eq(propertyMember.role, "agent"),
          ne(propertyMember.status, "revoked"),
        ),
      );

    const agentsByProperty = new Map<string, typeof agentRows>();
    for (const a of agentRows) {
      if (!a.propertyId) continue;
      const list = agentsByProperty.get(a.propertyId) ?? [];
      list.push(a);
      agentsByProperty.set(a.propertyId, list);
    }

    const items = properties.map((p) => ({
      ...p,
      agents: agentsByProperty.get(p.id) ?? [],
    }));

    return ok({ items, total });
  } catch (error) {
    return handleError(error);
  }
};

export const getAgentCount = async () => {
  try {
    const session = await requireSession();

    const properties = await db
      .select({
        id: property.id,
      })
      .from(property)
      .innerJoin(
        propertyMember,
        and(
          eq(propertyMember.propertyId, property.id),
          eq(propertyMember.userId, session.user.id),
          eq(propertyMember.role, "owner"),
        ),
      );

    if (properties.length === 0) return ok(0);

    const [agentRows] = await db
      .select({
        value: count(),
      })
      .from(propertyMember)
      .innerJoin(user, eq(user.id, propertyMember.userId))
      .where(
        and(
          inArray(
            propertyMember.propertyId,
            properties.map((p) => p.id),
          ),
          eq(propertyMember.role, "agent"),
          ne(propertyMember.status, "revoked"),
        ),
      )
      .limit(1);

    return ok(agentRows.value);
  } catch (error) {
    return handleError(error);
  }
};

export const getListingCount = async () => {
  try {
    const session = await requireSession();

    const [listingRows] = await db
      .select({ value: count() })
      .from(propertyMember)
      .innerJoin(
        listing,
        and(
          eq(listing.propertyId, propertyMember.propertyId),
          eq(listing.status, "active"),
        ),
      )
      .where(
        and(
          eq(propertyMember.userId, session.user.id),
          eq(propertyMember.role, "owner"),
          ne(propertyMember.status, "revoked"),
        ),
      )
      .limit(1);

    return ok(listingRows.value);
  } catch (error) {
    return handleError(error);
  }
};
