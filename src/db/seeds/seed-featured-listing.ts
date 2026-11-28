import { db } from '@/db';
import { listing } from '../schemas/listing-db-schema';
import { featuredListing } from '../schemas/featured-listing-db-schema';
import { eq } from 'drizzle-orm';

type NewFeatured = typeof featuredListing.$inferInsert;

const FEATURE_RATE = 0.15; // ~15% of active listings
const DAY = 24 * 60 * 60 * 1000;
const DURATIONS = [7, 14, 30]; // days

const randInt = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T>(arr: readonly T[]): T => arr[randInt(0, arr.length - 1)];
const fromNow = (days: number) => new Date(Date.now() + days * DAY);
const addDays = (date: Date, days: number) =>
    new Date(date.getTime() + days * DAY);

function buildFeatured(listingId: string): NewFeatured {
    const duration = pick(DURATIONS);
    const r = Math.random();

    let start: Date;

    if (r < 0.6) {
        // currently featured: started in the past, still running
        start = fromNow(-randInt(1, duration - 1));
    } else if (r < 0.8) {
        // upcoming: starts within the next two weeks
        start = fromNow(randInt(1, 14));
    } else {
        // expired: already ended 1-60 days ago
        start = fromNow(-(duration + randInt(1, 60)));
    }

    // end > start always holds, which satisfies featured_listing_dates_check
    return { listingId, start_date: start, end_date: addDays(start, duration) };
}

async function main() {
    const active = await db
        .select({ id: listing.id })
        .from(listing)
        .where(eq(listing.status, 'active'));

    // listing_id is unique, so skip listings that are already featured
    const existing = new Set(
        (
            await db
                .select({ id: featuredListing.listingId })
                .from(featuredListing)
        ).map((f) => f.id),
    );

    const rows = active
        .filter((l) => !existing.has(l.id) && Math.random() < FEATURE_RATE)
        .map((l) => buildFeatured(l.id));

    console.log(`Active listings: ${active.length}, featuring: ${rows.length}`);

    const CHUNK = 500;
    for (let i = 0; i < rows.length; i += CHUNK) {
        await db
            .insert(featuredListing)
            .values(rows.slice(i, i + CHUNK))
            .onConflictDoNothing();
    }

    console.log(`Seeded ${rows.length} featured listings`);
    process.exit(0);
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
