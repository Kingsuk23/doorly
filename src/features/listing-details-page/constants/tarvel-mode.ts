import {
    Bike,
    CarFront,
    Footprints,
    LucideIcon,
    TrainFront,
} from 'lucide-react';

export const TRAVEL_MODE = [
    {
        icon: CarFront,
        label: 'Car',
        value: 'car',
    },
    {
        icon: TrainFront,
        label: 'Train',
        value: 'train',
    },
    {
        icon: Bike,
        label: 'Bike',
        value: 'bike',
    },

    {
        icon: Footprints,
        label: 'Walk',
        value: 'walk',
    },
];

export const TRAVEL_ICONS: Record<TravelModeType, LucideIcon> = {
    car: CarFront,
    train: TrainFront,
    bike: Bike,
    walk: Footprints,
};

export type TravelModeType = (typeof TRAVEL_MODE)[number]['value'];
