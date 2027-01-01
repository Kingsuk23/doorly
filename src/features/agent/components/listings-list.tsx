"use client";

import Pagination from "@/features/pagination/components/pagination";
import { FilterParams } from "../types";
import { useEffect, useState } from "react";
import { House } from "lucide-react";
import toast from "react-hot-toast";
import { useGetListingsByAgentId } from "../quriues/listings-quires";
import ListingCard from "./listing-card";
import ListingCardSkeleton from "./skeleton/listing-card-skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import ListingSortDropdown from "./listing-sort-dropdown";
import PropertyTypeFilter from "@/features/profile/components/property-type-filter";
import ListingTypeDropdown from "./listing-type-dropdown";
import ListingStatusDropdown from "./listing-status-dropdown";

const PAGE_SIZE = 6;

const ListingsList = () => {
  const [filter, setFilter] = useState<FilterParams>({
    page: 1,
    sort: "newest",
    listing_type: "",
    propertyType: "",
    status: "",
  });

  const {
    data: result,
    isError,
    error,
    isPending,
  } = useGetListingsByAgentId(filter);

  useEffect(() => {
    if (result && !result?.success) {
      toast.error(result.error.message);
      return;
    }
    if (isError) {
      toast.error(error.message);
      return;
    }
  }, [result, error, isError]);

  const listings = result?.success ? result.data.items : [];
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
      <div className="flex md:items-center justify-between gap-2 max-md:flex-col">
        <div className="flex gap-2 md:items-center max-md:flex-col">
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
          <ListingTypeDropdown
            listing_type={filter.listing_type}
            onClick={(value) => {
              setFilter((prev) => ({
                ...prev,
                page: Math.min(Math.max(1, 1), totalPages),
                listing_type: value,
              }));
            }}
          />
          <ListingStatusDropdown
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
        <ListingSortDropdown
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
              <ListingCardSkeleton key={idx} />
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
          <div className="flex max-h-80 flex-col space-y-4 overflow-y-auto p-px mt-3">
            {listings.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 rounded-lg px-4 py-10 text-center">
                <House className="size-10 text-muted-foreground" aria-hidden />
                <p className="font-semibold">No properties added yet</p>
                <p className="max-w-xs text-sm text-muted-foreground">
                  Add your first listing and it will appear here.
                </p>
              </div>
            ) : (
              listings.map((listing) => (
                <ListingCard listing={listing} key={listing.id} />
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

export default ListingsList;
