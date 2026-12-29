import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getPropertiesByUser } from "../../actions/property-action";
import { UserPropertyType } from "../../types";

export const propertyKey = {
  getPropertyKey: (filter: UserPropertyType) => [
    "get_property_by_user_id",
    filter,
  ],
};

export const useGetPropertyByUserId = (filter: UserPropertyType) => {
  return useQuery({
    queryKey: propertyKey.getPropertyKey(filter),
    queryFn: () => getPropertiesByUser(filter),
    staleTime: 5 * 1000,
    placeholderData: keepPreviousData,
  });
};
