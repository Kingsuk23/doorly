import { PriceRange } from '../constants/price-ranges';

export function getPriceRange(
    value: string | null | undefined,
    ranges: readonly PriceRange[],
): { min: number | null; max: number | null } {
    const found = ranges.find((r) => r.value === value);
    return { min: found?.min ?? null, max: found?.max ?? null };
}
