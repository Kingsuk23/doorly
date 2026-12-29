"use client";

import Pagination from "@/features/pagination/components/pagination";
import { useEffect, useState } from "react";
import { useGetPropertyByUserId } from "./queries/property-query";
import toast from "react-hot-toast";
import { House } from "lucide-react";
import PropertyCard from "./property-card";
import PropertySortDropdown from "./property-sort-dropdown";
import { UserPropertyType } from "../types";
import PropertyTypeFilter from "./property-type-filter";
import PropertyStatusDropdown from "./property-status-dropdown";
import PropertyCardSkeleton from "./skeletons/property-card-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

const PAGE_SIZE = 6;

const PropertyList = () => {
  const [filter, setFilter] = useState<UserPropertyType>({
    page: 1,
    sort: "newest",
    propertyType: "",
    status: "",
  });

  const {
    data: result,
    isError,
    error,
    isPending,
  } = useGetPropertyByUserId(filter);

  useEffect(() => {
    if (result && !result?.success) {
      toast.error(result.error.message);
      return;
    }
    if (isError) {
      toast.error(error.message);
      return;
    }
  }, [result]);

  const properties = result?.success ? result.data.items : [];
  const total = result?.success ? result.data.total : 0;

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(Math.max(filter.page, 1), totalPages);

  const goTo = (page: number) => {
    setFilter((prev) => ({
      ...prev,
      page: Math.min(Math.max(page, 1), totalPages),
    }));
  };

  return (
    <div className="mt-4 flex flex-col">
      <div className="flex items-center justify-between">
        <div className="flex gap-2 items-center">
          <PropertyTypeFilter
            propertyType={filter.propertyType}
            onClick={(value) => {
              setFilter((prev) => ({
                ...prev,
                page: Math.min(Math.max(1, 1), totalPages),
                propertyType: value,
              }));
            }}
          />
          <PropertyStatusDropdown
            status={filter.status}
            onClick={(value) => {
              setFilter((prev) => ({
                ...prev,
                page: Math.min(Math.max(1, 1), totalPages),
                status: value,
              }));
            }}
          />
        </div>
        <PropertySortDropdown
          sort={filter.sort}
          onClick={(value) => {
            setFilter((prev) => ({
              ...prev,
              page: Math.min(Math.max(1, 1), totalPages),
              sort: value,
            }));
          }}
        />
      </div>
      {isPending ? (
        <>
          <div className="flex max-h-80 flex-col space-y-4 overflow-y-auto p-px no-scrollbar mt-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <PropertyCardSkeleton key={idx} />
            ))}
          </div>
          <div className="flex items-center justify-center space-x-2 py-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Skeleton key={idx} className="size-9 rounded-md shrink-0" />
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="flex max-h-80 flex-col space-y-4 overflow-y-auto p-px no-scrollbar mt-3">
            {properties.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 rounded-lg px-4 py-10 text-center">
                <House className="size-10 text-muted-foreground" aria-hidden />
                <p className="font-semibold">No properties added yet</p>
                <p className="max-w-xs text-sm text-muted-foreground">
                  Add your first property and it will appear here.
                </p>
              </div>
            ) : (
              properties.map((property) => (
                <PropertyCard
                  key={property.id}
                  agents={property.agents}
                  area_size={property.area_size}
                  property_type={property.property_type}
                  created_at={property.created_at}
                  id={property.id}
                  status={property.status}
                  stepId={property.stepId}
                />
              ))
            )}
          </div>
          <Pagination
            currentPage={currentPage}
            pageSize={PAGE_SIZE}
            totalCount={total}
            siblingCount={1}
            isPerviousDisable={currentPage <= 1}
            isNextDisable={currentPage >= totalPages}
            onPervious={() => goTo(currentPage - 1)}
            onNext={() => goTo(currentPage + 1)}
            setPage={(page) => goTo(Number(page))}
            className="mt-3"
          />
        </>
      )}
    </div>
  );
};

export default PropertyList;
