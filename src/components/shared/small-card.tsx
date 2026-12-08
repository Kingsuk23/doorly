import Image from 'next/image';

import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { moneyFormatter } from '@/lib/money-formater';

interface SmallCardProps {
    thumbnail: string;
    title: string;
    street_address: string;
    areaSize: string;
    bedrooms: number;
    bathrooms: string;
    price: string;
}

const SmallCard = ({
    thumbnail,
    title,
    street_address,
    areaSize,
    bathrooms,
    bedrooms,
    price,
}: SmallCardProps) => {
    return (
        <Card className="p-2 gap-2 shrink-0">
            <CardHeader className="relative aspect-video w-50 overflow-hidden rounded-lg">
                <Image
                    src={thumbnail ?? ''}
                    alt={title ?? ''}
                    sizes="(min-width: 1360px) 547px, (min-width: 780px) calc(42.14vw - 20px), calc(93.7vw - 44px)"
                    fill
                    className="object-cover"
                />
            </CardHeader>
            <CardContent className="p-0 space-y-1">
                <CardTitle className="font-semibold text-black truncate line-clamp-1 max-w-50">
                    {title}
                </CardTitle>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    {street_address}
                </p>
                <p className="text-xs text-muted-foreground">
                    {areaSize} sq.ft · {bedrooms}
                    bed · {bathrooms} bath
                </p>

                <div className="flex items-center justify-between pt-1">
                    <span className="font-semibold">
                        {moneyFormatter.format(Number(price))}
                    </span>
                </div>
            </CardContent>
        </Card>
    );
};

export default SmallCard;
