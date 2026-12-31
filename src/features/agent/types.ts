import { PropertyTypes } from "../listing-result-page/constants/proeprty-types";
import { PropertySortValue } from "../profile/constants/property-sort-option";
import { ListingSortValue } from "./constants/listing-sort-options";
import { ListingStatusFilterType } from "./constants/listing-status-options";
import { ListingStatus } from "./constants/listing-statuses";
import { ListingTypeValueType } from "./constants/listing-types";

export type listingResult = {
  id: string;
  propertyId: string;
  status:
    | "draft"
    | "pending"
    | "expired"
    | "active"
    | "sold"
    | "rented"
    | "withdrawn";
  listing_type: "rent" | "sale";
  price: string | null;
  sold_at: Date | null;
  sold_price: number | null;
  title: string | null;
  property: {
    id: string;
    favoriteCount: number;
    viewCount: number;
    queryCount: number;
    media: {
      url: string;
    }[];
  } | null;
  listingStepProgress: {
    id: string;
    stepId:
      | "review_publish_c"
      | "basic_c"
      | "pricing_c"
      | "schedule_c"
      | "media_c";
  } | null;
  featuredListing: {
    id: string;
  } | null;
};

export type listingRow = {
  items: listingResult[];
  total: number;
};

export type FilterParams = {
  status: ListingStatusFilterType;
  listing_type: ListingTypeValueType;
  page: number;
  sort: ListingSortValue;
  propertyType: PropertyTypes;
};
