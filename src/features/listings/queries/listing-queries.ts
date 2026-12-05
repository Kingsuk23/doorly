import { useQuery } from '@tanstack/react-query';
import { getListingById } from '../actions/listing-action';
import { getListingMedia } from '../actions/listing-image-action';
import { recommendedProperty } from '@/features/properties/actions/property-actions';

export const listingKey = {
    getListingById: (id: string) => ['get-listing-by-id', id] as const,
    listingMedia: (listingId: string) =>
        ['get-listing-media', listingId] as const,

    recommendedHouse: (lat: number, lng: number, currentListingId: string) => [
        'recommended_house',
        lat,
        lng,
        currentListingId,
    ],
};

export const useGetListingById = (id: string) => {
    return useQuery({
        queryKey: listingKey.getListingById(id),
        queryFn: () => getListingById(id),
    });
};

export const useGetListingMedia = (listingId: string) => {
    return useQuery({
        queryKey: listingKey.listingMedia(listingId),
        queryFn: () => getListingMedia({ listingId }),
    });
};

export const useRecommendedHouse = (
    lat: number,
    lng: number,
    currentListingId: string,
) => {
    return useQuery({
        queryKey: listingKey.recommendedHouse(lat, lng, currentListingId),
        queryFn: () => recommendedProperty(lat, lng, currentListingId),
    });
};
