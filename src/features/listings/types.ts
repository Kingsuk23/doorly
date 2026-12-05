export type cardData = {
    id: string | null;
    createdAt: Date | null;
    price: string | null;
    title: string | null;
    imageUrl: string | null;
    bedrooms: number | null;
    bathrooms: string | null;
    areaSize: string | null;
    address: string | null;
    city: string | null;
    likedId: string | null;
    propertyId: string | null;
    lat: number | null;
    lng: number | null;
};

export type historicalWeather = {
    month: number;
    temp: number;
    precip: number;
    snow: number;
    uv: number;
    humidity: number;
};

export type SchoolsType = {
    name: string;
    distanceM: number;
    operator: string | null;
    grades: string | null;
    isced: number | null;
};
