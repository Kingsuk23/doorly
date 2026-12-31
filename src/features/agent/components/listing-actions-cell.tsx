"use client";

import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { LogOut, MoreHorizontal, MoreVertical, Pen, Star } from "lucide-react";
import Link from "next/link";

import FeaturedListingModal from "./featured-listing-modal";
import { featuredListingType } from "@/db/schemas/featured-listing-db-schema";
import RemoveFeaturedListingModal from "./remove-featured-listing-modal";
import DeleteListingModal from "./exit-property-modal";
import ExitPropertyModal from "./exit-property-modal";

interface ListingActionSellProps {
  id: string;
  stepId:
    | "basic_c"
    | "pricing_c"
    | "schedule_c"
    | "media_c"
    | "review_publish_c"
    | undefined;
  featured: { id: string } | null;
  propertyId: string;
}

const ListingActionCell = ({
  id,
  stepId,
  featured,
  propertyId,
}: ListingActionSellProps) => {
  const [openFeaturedListing, setOpenFeaturedListing] = useState(false);
  const [openRemoveFeaturedListing, setOpenRemoveFeaturedListing] =
    useState(false);
  const [exitProperty, setExitProperty] = useState(false);

  return (
    <div className="absolute top-2 right-2">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="ghost" className="size-6 p-0" />}
        >
          <span className="sr-only">Open menu</span>
          <MoreVertical className="h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-fit">
          <DropdownMenuGroup>
            <DropdownMenuItem
              render={<Link href={`listings/new/${id}/edit?step=${stepId}`} />}
            >
              <Pen /> Edit
            </DropdownMenuItem>

            {featured ? (
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => setOpenRemoveFeaturedListing(true)}
              >
                <Star className="fill-current" /> Remove Featured
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem onClick={() => setOpenFeaturedListing(true)}>
                <Star /> Featured listing
              </DropdownMenuItem>
            )}
            <DropdownMenuItem
              className="text-destructive"
              onClick={() => setExitProperty(true)}
            >
              <LogOut /> Exit Property
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      {openFeaturedListing && (
        <FeaturedListingModal
          open={openFeaturedListing}
          onOpenChange={setOpenFeaturedListing}
          listingId={id}
        />
      )}
      {openRemoveFeaturedListing && featured && (
        <RemoveFeaturedListingModal
          open={openRemoveFeaturedListing}
          onOpenChange={setOpenRemoveFeaturedListing}
          listingId={id}
          id={featured.id}
        />
      )}
      {exitProperty && (
        <ExitPropertyModal
          open={exitProperty}
          onOpenChange={setExitProperty}
          listingId={id}
          propertyId={propertyId}
        />
      )}
    </div>
  );
};

export default ListingActionCell;
