import { asc, desc, SQL } from "drizzle-orm";

import { PropertySortValue } from "../constants/property-sort-option";
import { property } from "@/db/schemas/property-db-schema";

export const PROPERTY_ORDER_BY = {
  newest: [desc(property.createdAt), desc(property.id)],
  oldest: [asc(property.createdAt), asc(property.id)],
  bedrooms_desc: [desc(property.bedrooms), desc(property.id)],
  area_desc: [desc(property.livingAreaSqft), desc(property.id)],
  build_year_asc: [asc(property.yearBuilt), asc(property.id)],
  build_year_desc: [desc(property.yearBuilt), desc(property.id)],
} satisfies Record<PropertySortValue, SQL[]>;
