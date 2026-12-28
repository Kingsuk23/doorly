"use client";

import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, ImageOff, Ruler } from "lucide-react";

import { Card } from "@/components/ui/card";
import LikeButton from "@/components/shared/like-button";
import { moneyFormatter } from "@/lib/money-formater";

interface LikedPropertyCardProps {
  street_address: string;
  bed: number | null;
  bath: string | null;
  price: string | null;
  area_size: string | null;
  thumbnail: string | null;
  title: string | null;
  propertyId: string;
  id: string;
}

const LikedPropertyCard = ({
  street_address,
  area_size,
  bath,
  bed,
  price,
  thumbnail,
  title,
  propertyId,
  id,
}: LikedPropertyCardProps) => {
  const specs = [
    { icon: BedDouble, value: bed, label: "bed" },
    { icon: Bath, value: bath, label: "bath" },
    { icon: Ruler, value: area_size, label: "sq.ft" },
  ].filter((spec) => spec.value !== null && spec.value !== "");

  return (
    <Card className="relative shrink-0 gap-0 overflow-hidden p-0 transition-colors hover:bg-muted/40">
      <Link
        href={`/listings/${propertyId}`}
        className="flex gap-3 p-2 sm:gap-4"
      >
        <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-lg bg-muted sm:aspect-4/3 sm:w-44">
          {thumbnail ? (
            <Image
              src={thumbnail}
              alt={title ?? street_address}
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

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 py-1">
          <div className="space-y-0.5 pr-10">
            <h3 className="truncate text-lg font-semibold text-foreground">
              {title ?? "Untitled property"}
            </h3>
            <p className="truncate text-sm text-muted-foreground">
              {street_address}
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
            {specs.map(({ icon: Icon, value, label }) => (
              <li key={label} className="flex items-center gap-1">
                <Icon className="size-3.5" aria-hidden />
                {value} {label}
              </li>
            ))}
          </ul>

          <p className="text-lg font-semibold text-foreground">
            {price ? moneyFormatter.format(Number(price)) : "Price on request"}
          </p>
        </div>
      </Link>

      <LikeButton
        likedId={id}
        propertyId={propertyId}
        className="absolute right-2 top-2"
      />
    </Card>
  );
};

export default LikedPropertyCard;
