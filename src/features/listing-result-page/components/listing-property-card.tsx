import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { moneyFormatter } from '@/lib/money-formater';
import Image from 'next/image';
import Link from 'next/link';
import { listing } from '../../listings/types';
import LikeButton from '@/components/shared/like-button';

interface ListingPropertyCardProps {
    listing: listing;
    onHover?: (id: string | null) => void;
}

const ListingPropertyCard = ({
    listing,
    onHover,
}: ListingPropertyCardProps) => {
    return (
        <Card
            className="p-2 gap-2 group relative"
            onMouseEnter={() => onHover?.(listing.id)}
            onMouseLeave={() => onHover?.(null)}
            onFocus={() => onHover?.(listing.id)}
            onBlur={() => onHover?.(null)}
        >
            <Link href={`/listings/${listing.propertyId}`}>
                <CardHeader className="relative aspect-video w-full overflow-hidden rounded-lg">
                    <Image
                        src={listing.imageUrl ?? ''}
                        alt={listing.title ?? ''}
                        fill
                        sizes="(min-width: 1360px) 388px, (min-width: 1040px) calc(26.67vw + 31px), (min-width: 640px) calc(47.89vw - 21px), calc(100vw - 36px)"
                        className="object-cover group-hover:scale-105 transition-all duration-300"
                    />
                </CardHeader>
                <CardContent className="p-0 space-y-1">
                    <CardTitle className="font-semibold text-lg text-black truncate line-clamp-1 max-w-90">
                        {listing.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground truncate line-clamp-1 max-w-90">
                        {listing.address},{listing.city}
                    </p>
                    <p className="text-sm text-muted-foreground">
                        {listing.areaSize} sq.ft · {listing.bedrooms}
                        bed · {listing.bathrooms} bath
                    </p>

                    <p className="font-semibold text-base">
                        {moneyFormatter.format(Number(listing.price))}
                    </p>
                </CardContent>
            </Link>
            <LikeButton
                propertyId={listing.propertyId}
                likedId={listing.likedId ?? ''}
                className="absolute top-4 right-4"
            />
        </Card>
    );
};

export default ListingPropertyCard;
