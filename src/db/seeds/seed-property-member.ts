// src/db/seed/seed-property-member.ts
import { db } from '@/db';
import { eq } from 'drizzle-orm';
import { user } from '../schemas/user-db-schema';
import { agent } from '../schemas/agent-db-schema';
import { property } from '../schemas/property-db-schema';
import { propertyMember } from '../schemas/property-member-db-schema';

type Member = typeof propertyMember.$inferInsert;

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

// mostly approved, a few pending/revoked so your UI has every state to show
function randomStatus(): Member['status'] {
    const r = Math.random();
    if (r < 0.8) return 'approved';
    if (r < 0.95) return 'pending';
    return 'revoked';
}

async function main() {
    // adjust the filter to however you mark regular users (role column, etc.)
    const users = await db
        .select({ id: user.id })
        .from(user)
        .where(eq(user.role, 'user'));
    const agents = await db.select({ userId: agent.userId }).from(agent);
    const properties = await db.select({ id: property.id }).from(property);

    console.log(
        `users: ${users.length}, agents: ${agents.length}, properties: ${properties.length}`,
    );

    const pool = shuffle(properties.map((p) => p.id));
    const rows: Member[] = [];
    let cursor = 0;

    // 1. owners: each user gets 5-10 distinct properties
    for (const u of users) {
        const count = randInt(5, 10);
        const owned = pool.slice(cursor, cursor + count);
        cursor += count;

        for (const propertyId of owned) {
            rows.push({
                propertyId,
                userId: u.id,
                role: 'owner',
                status: 'approved',
            });
        }

        // 2. agents: 1-2 per property
        for (const propertyId of owned) {
            const picked = shuffle(agents).slice(0, randInt(1, 2));
            for (const a of picked) {
                if (a.userId === u.id) continue; // avoid owner = agent
                rows.push({
                    propertyId,
                    userId: a.userId,
                    role: 'agent',
                    status: randomStatus(),
                });
            }
        }
    }

    if (cursor > pool.length) {
        console.warn(
            `Needed ${cursor} properties but only ${pool.length} exist. ` +
                `Properties past the end were skipped, so some users got fewer than 5.`,
        );
    }

    // 3. insert in chunks (keeps you well under Postgres's parameter limit)
    const CHUNK = 1000;
    for (let i = 0; i < rows.length; i += CHUNK) {
        await db
            .insert(propertyMember)
            .values(rows.slice(i, i + CHUNK))
            .onConflictDoNothing(); // unique (property_id, user_id) makes re-runs safe
    }

    console.log(`Seeded ${rows.length} property members`);
    process.exit(0);
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
