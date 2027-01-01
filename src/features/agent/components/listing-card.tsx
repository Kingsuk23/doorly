"use client";

import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { CalendarCheck, Eye, Heart, ImageOff } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { moneyFormatter } from "@/lib/money-formater";
import { listingStatusStyles } from "../constants/listing-statuses";
import { listingResult } from "../types";
import ListingActionCell from "./listing-actions-cell";

const ListingCard = ({ listing }: { listing: listingResult }) => {
  const image = listing.property?.media?.[0]?.url;
  const isSold = Boolean(listing.sold_at);

  const previewUrl = `/listings/${listing.propertyId}`;
  const money = (value: string | number | null | undefined) =>
    value != null ? moneyFormatter.format(Number(value)) : "Price on request";

  const stats = [
    { icon: Eye, value: listing.property?.viewCount, label: "Views" },
    { icon: Heart, value: listing.property?.favoriteCount, label: "Likes" },
    {
      icon: CalendarCheck,
      value: listing.property?.queryCount,
      label: "Tours",
    },
  ];

  return (
    <Card className="relative shrink-0 gap-0 overflow-hidden p-0 transition-colors hover:bg-muted/40">
      <ListingActionCell
        id={listing.id}
        featured={listing.featuredListing}
        propertyId={listing.propertyId}
        stepId={listing.listingStepProgress?.stepId}
        title={listing.title ?? ""}
      />

      <div className="flex gap-3 p-2 sm:gap-4">
        <div className="relative aspect-square w-28 shrink-0 self-start overflow-hidden rounded-lg bg-muted sm:aspect-4/3 sm:w-44">
          {image ? (
            <Image
              src={image}
              alt={listing.title ?? "Property photo"}
              fill
              sizes="(min-width: 640px) 176px, 112px"
              className="object-cover"
            />
          ) : (
            <ImageOff
              aria-label="No photo"
              className="absolute inset-0 m-auto size-6 text-muted-foreground"
            />
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2 py-1">
          <div className="space-y-1 pr-10">
            <div className="flex flex-wrap gap-1.5 text-xs font-medium capitalize">
              {listing.status && (
                <span
                  className={cn(
                    "rounded-full bg-primary/10 px-2 py-0.5",
                    listingStatusStyles[listing.status],
                  )}
                >
                  {listing.status.replaceAll("_", " ")}
                </span>
              )}
              {listing.listing_type && (
                <span className="rounded-full bg-muted px-2 py-0.5 text-muted-foreground">
                  {listing.listing_type.replaceAll("_", " ")}
                </span>
              )}
            </div>
            <h3 className="truncate text-base font-semibold text-foreground">
              {listing.title ?? "Untitled property"}
            </h3>
          </div>

          {isSold ? (
            <div>
              <p className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-lg font-semibold text-foreground">
                  {money(listing.sold_price ?? listing.price)}
                </span>
                {listing.sold_price != null && listing.price != null && (
                  <span className="text-sm text-muted-foreground line-through">
                    {money(listing.price)}
                  </span>
                )}
              </p>
              <p className="text-xs text-muted-foreground">
                Sold on {format(new Date(listing.sold_at!), "MMM d, yyyy")}
              </p>
            </div>
          ) : (
            <p className="text-lg font-semibold text-foreground">
              {money(listing.price)}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              {stats.map(({ icon: Icon, value, label }) => (
                <li key={label} className="flex items-center gap-1">
                  <Icon className="size-3.5" aria-hidden />
                  <span className="font-medium text-foreground">
                    {value ?? 0}
                  </span>
                  {label}
                </li>
              ))}
            </ul>

            <Link
              href={previewUrl}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              <Eye className="size-4" /> Preview
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ListingCard;
