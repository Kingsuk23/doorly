// src/db/seed/seed-listing.ts
import { db } from '@/db';
import { and, eq } from 'drizzle-orm';
import { listing } from '../schemas/listing-db-schema';
import { propertyMember } from '../schemas/property-member-db-schema';
import { agent } from '../schemas/agent-db-schema';
import { listingStepProgress } from '../schemas/listing-step-progress-db-schema';

type NewListing = typeof listing.$inferInsert;
type Status = NewListing['status'];
type ListingType = NewListing['listing_type'];

const LISTING_RATE = 1; // 1 = every eligible property, 0.7 = ~70%
const DAY = 24 * 60 * 60 * 1000;

const STEPS = [
    'basic_c',
    'pricing_c',
    'schedule_c',
    'media_c',
    'review_publish_c',
] as const;

const randInt = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T>(arr: readonly T[]): T => arr[randInt(0, arr.length - 1)];
const daysAgo = (d: number) => new Date(Date.now() - d * DAY);
const addDays = (date: Date, d: number) => new Date(date.getTime() + d * DAY);

// weighted pick: [value, weight][]
function weighted<T>(items: [T, number][]): T {
    const total = items.reduce((s, [, w]) => s + w, 0);
    let r = Math.random() * total;
    for (const [value, w] of items) {
        if ((r -= w) <= 0) return value;
    }
    return items[0][0];
}

const SALE_STATUS: [Status, number][] = [
    ['active', 55],
    ['pending', 10],
    ['sold', 15],
    ['draft', 8],
    ['withdrawn', 5],
    ['expired', 7],
];
const RENT_STATUS: [Status, number][] = [
    ['active', 60],
    ['pending', 8],
    ['rented', 15],
    ['draft', 7],
    ['withdrawn', 5],
    ['expired', 5],
];

const ADJECTIVES = [
    'Modern',
    'Spacious',
    'Cozy',
    'Luxury',
    'Bright',
    'Charming',
    'Elegant',
    'Renovated',
];
const KINDS = [
    'Family Home',
    'Apartment',
    'Townhouse',
    'Villa',
    'Condo',
    'Residence',
];
const FEATURES = [
    'open-plan living area',
    'updated kitchen',
    'private balcony',
    'natural light throughout',
    'close to schools and transit',
    'quiet neighborhood',
    'secure parking',
    'generous storage',
];

function buildListing(
    propertyId: string,
    agentId: string,
    i: number,
): NewListing {
    const listing_type: ListingType = Math.random() < 0.6 ? 'sale' : 'rent';
    const status = weighted(
        listing_type === 'sale' ? SALE_STATUS : RENT_STATUS,
    );

    const price =
        listing_type === 'sale'
            ? randInt(80, 2500) * 1000
            : randInt(5, 60) * 100;

    // date window per status; keeps every date check constraint valid
    let listed_at: Date | null = null;
    let expires_at: Date | null = null;
    let sold_at: Date | null = null;
    let sold_price: number | null = null;

    if (status !== 'draft') {
        const ago =
            status === 'active'
                ? randInt(1, 60)
                : status === 'pending'
                  ? randInt(10, 80)
                  : status === 'sold' || status === 'rented'
                    ? randInt(60, 200)
                    : status === 'expired'
                      ? randInt(100, 300)
                      : randInt(20, 150); // withdrawn
        listed_at = daysAgo(ago);
        expires_at = addDays(listed_at, 90);

        if (status === 'sold') {
            sold_at = addDays(listed_at, randInt(10, 50));
            sold_price = Math.round(price * (0.92 + Math.random() * 0.1));
        }
    }

    const title = `${pick(ADJECTIVES)} ${pick(KINDS)} for ${listing_type === 'sale' ? 'Sale' : 'Rent'}`;
    const description =
        `${title}. Features ${pick(FEATURES)} and ${pick(FEATURES)}. ` +
        `Well maintained and ready to ${listing_type === 'sale' ? 'move in' : 'rent'}.`;

    return {
        propertyId,
        agentId,
        listing_type,
        status,
        price: price.toFixed(2),
        currency: 'USD',
        listed_at,
        expires_at,
        sold_at,
        sold_price,
        title,
        description,
        mls_number: `MLS-${Date.now().toString(36).toUpperCase()}-${String(i).padStart(6, '0')}`,
    };
}

async function main() {
    // approved agents per property (listing.agentId is agent.id, not user.id)
    const members = await db
        .select({ propertyId: propertyMember.propertyId, agentId: agent.id })
        .from(propertyMember)
        .innerJoin(agent, eq(agent.userId, propertyMember.userId))
        .where(
            and(
                eq(propertyMember.role, 'agent'),
                eq(propertyMember.status, 'approved'),
            ),
        );

    const agentsByProperty = new Map<string, string[]>();
    for (const m of members) {
        if (!m.propertyId) continue;
        agentsByProperty.set(m.propertyId, [
            ...(agentsByProperty.get(m.propertyId) ?? []),
            m.agentId,
        ]);
    }

    // property_id is unique on listing, so skip properties that already have one
    const existing = new Set(
        (await db.select({ propertyId: listing.propertyId }).from(listing)).map(
            (l) => l.propertyId,
        ),
    );

    const rows: NewListing[] = [];
    let i = 0;
    for (const [propertyId, agentIds] of agentsByProperty) {
        if (existing.has(propertyId)) continue;
        if (Math.random() > LISTING_RATE) continue;
        rows.push(buildListing(propertyId, pick(agentIds), i++));
    }

    console.log(`Creating ${rows.length} listings`);

    const CHUNK = 500;
    let stepCount = 0;

    for (let start = 0; start < rows.length; start += CHUNK) {
        const inserted = await db
            .insert(listing)
            .values(rows.slice(start, start + CHUNK))
            .onConflictDoNothing()
            .returning({
                id: listing.id,
                status: listing.status,
                listedAt: listing.listed_at,
            });

        const steps: (typeof listingStepProgress.$inferInsert)[] = [];
        for (const l of inserted) {
            // drafts are partially complete, everything else finished the wizard
            const done =
                l.status === 'draft' ? STEPS.slice(0, randInt(1, 4)) : STEPS;
            const base = l.listedAt ?? new Date();
            done.forEach((stepId, idx) => {
                steps.push({
                    listingId: l.id,
                    stepId,
                    completedAt: new Date(
                        base.getTime() - (done.length - idx) * 60 * 1000,
                    ),
                });
            });
        }

        if (steps.length) {
            await db
                .insert(listingStepProgress)
                .values(steps)
                .onConflictDoNothing();
            stepCount += steps.length;
        }
    }

    console.log(`Seeded ${rows.length} listings and ${stepCount} step rows`);
    process.exit(0);
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
