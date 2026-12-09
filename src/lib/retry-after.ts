export function getRetryAfterSeconds(resetMs: number): number {
    return Math.max(1, Math.ceil((resetMs - Date.now()) / 1000));
}
