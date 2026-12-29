export const PROPERTY_SORT_OPTIONS = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
  { label: "Most Bedrooms", value: "bedrooms_desc" },
  { label: "Largest Area", value: "area_desc" },
  { label: "Build Year: Newest", value: "build_year_desc" },
  { label: "Build Year: Oldest", value: "build_year_asc" },
] as const;

export type PropertySortValue = (typeof PROPERTY_SORT_OPTIONS)[number]["value"];
