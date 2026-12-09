import { AppError } from '@/lib/api/result';

function assertRange(min: number | null, max: number | null, label: string) {
    if (min !== null && max !== null && min > 0 && max > 0 && min > max) {
        throw new AppError(
            'BAD_REQUEST',
            `Min ${label} cannot be greater than max ${label}`,
        );
    }
}

export function validateFilterRanges(p: {
    min_price: number | null;
    max_price: number | null;
    min_living_area: number | null;
    max_living_area: number | null;
    min_lot_size: number | null;
    max_lot_size: number | null;
    min_home_age: number | null;
    max_home_age: number | null;
}) {
    assertRange(p.min_price, p.max_price, 'price');
    assertRange(p.min_living_area, p.max_living_area, 'living area');
    assertRange(p.min_lot_size, p.max_lot_size, 'lot size');
    assertRange(p.min_home_age, p.max_home_age, 'home age');
}
