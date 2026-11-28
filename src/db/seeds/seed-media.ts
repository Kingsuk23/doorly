// src/db/seed/seed-media.ts
import fs from 'node:fs';
import path from 'node:path';
import { db } from '@/db';
import { listing } from '../schemas/listing-db-schema';
import { media } from '../schemas/media-db-schema';

type NewMedia = typeof media.$inferInsert;
type Room = NonNullable<NewMedia['roomType']>;
type Category =
    | 'exterior'
    | 'kitchen'
    | 'bedroom'
    | 'bathroom'
    | 'floor_plan'
    | 'video';

type PoolItem = {
    fileId: string;
    url: string;
    thumb: string;
    width: number;
    height: number;
    size: number;
    mime: string;
    duration?: number;
};

const PEXELS_KEY = process.env.PEXELS_API_KEY!;
const CACHE_FILE = path.join(process.cwd(), '.seed-cache', 'media-pool.json');

// room_type is notNull but has no value for floor plans or videos.
// Falls back to 'exterior'. Better: add 'living_room' and 'other' to roomTypeEnum
// and change this to 'other'.
const FALLBACK_ROOM: Room = 'exterior';

// Optional: hand-picked floor plan URLs (or local /public paths). Stock search
// for floor plans is hit-and-miss, so use these if the results look off.
const FLOOR_PLAN_OVERRIDES: string[] = [
    // '/seed/floor-plans/plan-1.jpg',
];

const QUERIES: Record<Exclude<Category, 'video'>, string[]> = {
    exterior: [
        'modern house exterior',
        'residential house facade',
        'apartment building exterior',
    ],
    kitchen: ['modern kitchen interior', 'home kitchen island'],
    bedroom: ['bedroom interior', 'master bedroom'],
    bathroom: ['modern bathroom interior', 'home bathroom'],
    floor_plan: ['architectural floor plan', 'house floor plan blueprint'],
};
const VIDEO_QUERIES = ['house interior walkthrough', 'real estate home tour'];

const randInt = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

function shuffle<T>(arr: T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

async function pexels<T>(url: string): Promise<T> {
    const res = await fetch(url, { headers: { Authorization: PEXELS_KEY } });
    if (!res.ok) throw new Error(`Pexels ${res.status}: ${url}`);
    return res.json() as Promise<T>;
}

// file_size is notNull, so read it from the CDN; fall back to an estimate
async function fileSizeOf(url: string, fallback: number): Promise<number> {
    try {
        const res = await fetch(url, { method: 'HEAD' });
        const len = Number(res.headers.get('content-length'));
        return len > 0 ? len : fallback;
    } catch {
        return fallback;
    }
}

async function fetchPhotos(
    queries: string[],
    pages = 2,
    landscape = true,
): Promise<PoolItem[]> {
    const seen = new Set<number>();
    const items: PoolItem[] = [];

    for (const q of queries) {
        for (let page = 1; page <= pages; page++) {
            const data = await pexels<{ photos: any[] }>(
                `https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}` +
                    `&per_page=40&page=${page}${landscape ? '&orientation=landscape' : ''}`,
            );
            for (const p of data.photos) {
                if (seen.has(p.id)) continue;
                seen.add(p.id);
                items.push({
                    fileId: `pexels-photo-${p.id}`,
                    url: p.src.large2x,
                    thumb: p.src.medium,
                    width: p.width,
                    height: p.height,
                    size: 0,
                    mime: 'image/jpeg',
                });
            }
        }
    }

    for (let i = 0; i < items.length; i += 10) {
        await Promise.all(
            items.slice(i, i + 10).map(async (it) => {
                it.size = await fileSizeOf(
                    it.url,
                    Math.round(it.width * it.height * 0.25),
                );
            }),
        );
    }
    return items;
}

async function fetchVideos(queries: string[]): Promise<PoolItem[]> {
    const seen = new Set<number>();
    const items: PoolItem[] = [];

    for (const q of queries) {
        const data = await pexels<{ videos: any[] }>(
            `https://api.pexels.com/videos/search?query=${encodeURIComponent(q)}&per_page=30&orientation=landscape`,
        );
        for (const v of data.videos) {
            if (seen.has(v.id)) continue;
            // prefer a small-ish mp4 so seeded pages stay light
            const file =
                v.video_files.find(
                    (f: any) =>
                        f.file_type === 'video/mp4' && f.quality === 'sd',
                ) ??
                v.video_files.find((f: any) => f.file_type === 'video/mp4');
            if (!file) continue;
            seen.add(v.id);
            items.push({
                fileId: `pexels-video-${v.id}`,
                url: file.link,
                thumb: v.image,
                width: file.width ?? v.width,
                height: file.height ?? v.height,
                size: await fileSizeOf(
                    file.link,
                    Math.round(v.duration * 500_000),
                ),
                mime: 'video/mp4',
                duration: Math.max(1, Math.round(v.duration)),
            });
        }
    }
    return items;
}

// build the pool once, then reuse it from disk (Pexels allows ~200 requests/hour)
async function loadPool(): Promise<Record<Category, PoolItem[]>> {
    if (fs.existsSync(CACHE_FILE)) {
        console.log('Using cached media pool');
        return JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
    }

    console.log('Fetching media pool from Pexels...');
    const pool = {
        exterior: await fetchPhotos(QUERIES.exterior),
        kitchen: await fetchPhotos(QUERIES.kitchen),
        bedroom: await fetchPhotos(QUERIES.bedroom),
        bathroom: await fetchPhotos(QUERIES.bathroom),
        floor_plan: await fetchPhotos(QUERIES.floor_plan, 1, false),
        video: await fetchVideos(VIDEO_QUERIES),
    } satisfies Record<Category, PoolItem[]>;

    if (FLOOR_PLAN_OVERRIDES.length) {
        pool.floor_plan = FLOOR_PLAN_OVERRIDES.map((url, i) => ({
            fileId: `seed-floor-plan-${i}`,
            url,
            thumb: url,
            width: 1600,
            height: 1200,
            size: 250_000,
            mime: 'image/jpeg',
        }));
    }

    fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
    fs.writeFileSync(CACHE_FILE, JSON.stringify(pool));
    for (const [k, v] of Object.entries(pool))
        console.log(`  ${k}: ${v.length}`);
    return pool;
}

async function main() {
    const pool = await loadPool();

    const listings = await db
        .select({
            id: listing.id,
            propertyId: listing.propertyId,
            agentId: listing.agentId,
        })
        .from(listing);

    const hasMedia = new Set(
        (await db.select({ listingId: media.listingId }).from(media)).map(
            (m) => m.listingId,
        ),
    );
    const targets = listings.filter((l) => !hasMedia.has(l.id));
    console.log(`Adding media to ${targets.length} listings`);

    const rows: NewMedia[] = [];

    for (const l of targets) {
        let sort = 0;

        const add = (
            item: PoolItem,
            mediaType: NewMedia['mediaType'],
            roomType: Room,
            title: string,
            isPrimary = false,
        ) => {
            rows.push({
                propertyId: l.propertyId,
                listingId: l.id,
                mediaType,
                url: item.url,
                thumbnailUrl: item.thumb,
                title,
                roomType,
                sortOrder: sort++,
                isPrimary,
                width: item.width,
                height: item.height,
                fileSize: item.size,
                mimeType: item.mime,
                durationSeconds: item.duration ?? null,
                uploadedBy: l.agentId,
                fileId: item.fileId,
            });
        };

        // exterior first, so the cover image is the front of the property
        shuffle(pool.exterior)
            .slice(0, randInt(2, 3))
            .forEach((it, i) =>
                add(
                    it,
                    'photo',
                    'exterior',
                    i === 0 ? 'Front exterior' : `Exterior view ${i + 1}`,
                    i === 0,
                ),
            );

        shuffle(pool.kitchen)
            .slice(0, randInt(1, 2))
            .forEach((it, i) =>
                add(
                    it,
                    'photo',
                    'kitchen',
                    i === 0 ? 'Kitchen' : `Kitchen ${i + 1}`,
                ),
            );

        shuffle(pool.bedroom)
            .slice(0, randInt(2, 4))
            .forEach((it, i) =>
                add(
                    it,
                    'photo',
                    'bedroom',
                    i === 0 ? 'Master bedroom' : `Bedroom ${i + 1}`,
                ),
            );

        shuffle(pool.bathroom)
            .slice(0, randInt(1, 3))
            .forEach((it, i) =>
                add(
                    it,
                    'photo',
                    'bathroom',
                    i === 0 ? 'Main bathroom' : `Bathroom ${i + 1}`,
                ),
            );

        // one floor plan per listing
        if (pool.floor_plan.length) {
            add(
                shuffle(pool.floor_plan)[0],
                'floor_plan',
                FALLBACK_ROOM,
                'Floor plan',
            );
        }

        // ~40% of listings get a video tour
        if (pool.video.length && Math.random() < 0.4) {
            add(shuffle(pool.video)[0], 'video', FALLBACK_ROOM, 'Video tour');
        }
    }

    const CHUNK = 500;
    for (let i = 0; i < rows.length; i += CHUNK) {
        await db.insert(media).values(rows.slice(i, i + CHUNK));
    }

    console.log(`Seeded ${rows.length} media rows`);
    process.exit(0);
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
