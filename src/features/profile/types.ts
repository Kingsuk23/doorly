import { PropertyTypes } from "../listing-result-page/constants/proeprty-types";
import { PropertySortValue } from "./constants/property-sort-option";

export type Stat = { label: string; value: string | number };

export type AgentData = {
  propertyId: string | null;
  userId: string;
  name: string;
  image: string | null;
  status: "pending" | "approved" | "revoked";
};

export type UserPropertyType = {
  page: number;
  sort: PropertySortValue;
  propertyType: PropertyTypes;
  status: propertyStatusType;
};

export type propertyStatusType = "draft" | "publish" | "hidden" | "";
