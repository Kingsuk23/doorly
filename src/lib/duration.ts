import { formatDistance } from 'date-fns';

export const duration = (s: number | null | undefined): string => {
    if (s == null || !Number.isFinite(s) || s < 0) return '—';
    return formatDistance(0, s * 1000, { includeSeconds: true });
};
