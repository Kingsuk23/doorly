import { useQuery } from '@tanstack/react-query';
import { getFeaturedListing } from '../actions/featured-listing-action';

export const featuredListingKeys = {
    getFeaturedListings: ['get_featured_listings'],
};

export const useGetFeaturedListing = () => {
    return useQuery({
        queryKey: featuredListingKeys.getFeaturedListings,
        queryFn: getFeaturedListing,
    });
};
