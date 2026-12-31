export const LISTING_TYPE = [
  { label: "All types", value: "" },
  { label: "Rent", value: "rent" },
  { label: "Sale", value: "sale" },
];

export type ListingTypeValueType = (typeof LISTING_TYPE)[number]["value"];
