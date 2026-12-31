export const LISTING_SORT_OPTIONS = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
  { label: "High price", value: "high_price" },
  { label: "Low Price", value: "low_price" },
  { label: "Sold: Newest", value: "sold_newest" },
  { label: "Sold: Oldest", value: "sold_oldest" },
] as const;

export type ListingSortValue = (typeof LISTING_SORT_OPTIONS)[number]["value"];
