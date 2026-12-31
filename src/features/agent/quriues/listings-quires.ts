import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getListingByAgentUserId } from "../actions/listing-actions";
import { FilterParams } from "../types";

export const listingsKey = {
  getListingsByUserId: (filter: FilterParams) => [
    "get_listing_by_user_id",
    filter,
  ],
};

export const useGetListingsByAgentId = (filter: FilterParams) => {
  return useQuery({
    queryKey: listingsKey.getListingsByUserId(filter),
    queryFn: () => getListingByAgentUserId(filter),
    staleTime: 1000 * 5,
    placeholderData: keepPreviousData,
  });
};
