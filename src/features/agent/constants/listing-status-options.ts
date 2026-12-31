export const LISTING_STATUS_OPTIONS = [
  { value: "", label: "All status" },
  { value: "draft", label: "Draft" },
  { value: "pending", label: "Pending" },
  { value: "expired", label: "Expired" },
  { value: "active", label: "Active" },
  { value: "sold", label: "Sold" },
  { value: "rented", label: "Rented" },
  { value: "withdrawn", label: "Withdrawn" },
] as const;

export type ListingStatusFilterType =
  (typeof LISTING_STATUS_OPTIONS)[number]["value"];
