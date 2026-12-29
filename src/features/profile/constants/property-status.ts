import { propertyStatusType } from "../types";

export const PROPERTY_STATUS: { label: string; value: propertyStatusType }[] = [
  { label: "All status", value: "" },
  { label: "Hidden", value: "hidden" },
  { label: "Draft", value: "draft" },
  { label: "Publish", value: "publish" },
];
