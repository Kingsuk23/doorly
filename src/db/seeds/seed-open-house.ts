import { db } from '@/db';
import { listing } from '@/db/schemas/listing-db-schema';
import { openHouse } from '@/db/schemas/open-house-db-schema';
import { eq } from 'drizzle-orm';

const SLOTS = [
    { start: '10:00:00', end: '12:00:00' },
    { start: '12:00:00', end: '15:00:00' },
    { start: '13:00:00', end: '16:00:00' },
    { start: '14:00:00', end: '17:00:00' },
] as const;

const NOTES = [
    'Park on the street. Refreshments provided.',
    'Enter through the front gate.',
    'Agent on site to answer questions.',
    'Walk-ins welcome, no appointment needed.',
    null,
    null,
] as const;

const pick = <T>(arr: readonly T[]): T =>
    arr[Math.floor(Math.random() * arr.length)];

// Local YYYY-MM-DD (avoids the UTC shift from toISOString)
const toDateString = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// Upcoming dates for the next 4 weeks, weekends weighted heavily
function upcomingDates(): string[] {
    const dates: string[] = [];
    const today = new Date();
    for (let i = 1; i <= 28; i++) {
        const d = new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate() + i,
        );
        const day = d.getDay(); // 0 = Sun, 6 = Sat
        const isWeekend = day === 0 || day === 6;
        if (isWeekend || Math.random() < 0.1) dates.push(toDateString(d));
    }
    return dates;
}

async function seedOpenHouses() {
    const listings = await db
        .select({ id: listing.id })
        .from(listing)
        .where(eq(listing.status, 'active'));

    if (listings.length === 0) {
        console.log('No active listings found, nothing to seed.');
        return;
    }

    const dates = upcomingDates();
    const rows: (typeof openHouse.$inferInsert)[] = [];

    for (const { id } of listings) {
        if (Math.random() > 0.4) continue; // ~40% of listings get open houses

        const count = 1 + Math.floor(Math.random() * 3); // 1 to 3 events
        const chosenDates = [...dates]
            .sort(() => Math.random() - 0.5)
            .slice(0, count);

        for (const date of chosenDates) {
            const slot = pick(SLOTS);
            rows.push({
                listingId: id,
                date,
                startTime: slot.start,
                endTime: slot.end,
                note: pick(NOTES),
                isCancelled: Math.random() < 0.08, // a few cancelled for testing
            });
        }
    }

    // Insert in chunks to stay under Postgres' parameter limit
    const CHUNK = 500;
    for (let i = 0; i < rows.length; i += CHUNK) {
        await db
            .insert(openHouse)
            .values(rows.slice(i, i + CHUNK))
            .onConflictDoNothing();
    }

    console.log(
        `Seeded ${rows.length} open houses across ${new Set(rows.map((r) => r.listingId)).size} listings.`,
    );
}

seedOpenHouses()
    .then(() => process.exit(0))
    .catch((err) => {
        console.error(err);
        process.exit(1);
    });
