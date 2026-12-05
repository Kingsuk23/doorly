import { db } from '@/db';
import { property } from '@/db/schemas/property-db-schema';
import { taxHistory } from '@/db/schemas/tax-history-db-schema';

type NewTax = typeof taxHistory.$inferInsert;

const rand = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

const randFloat = (min: number, max: number) =>
    Math.random() * (max - min) + min;

const roundTo = (n: number, step: number) => Math.round(n / step) * step;

function buildTaxHistory(
    propertyId: string,
    areaSqft: number | null,
    endYear: number,
): NewTax[] {
    const rows: NewTax[] = [];
    const years = rand(5, 10);

    // Starting (oldest) values
    const startTotal =
        areaSqft && areaSqft > 0
            ? areaSqft * rand(80, 220)
            : rand(120_000, 500_000);

    let land = roundTo(startTotal * randFloat(0.25, 0.4), 100);
    let additions = roundTo(startTotal - land, 100);

    // Effective tax rate for this property, drifts slightly year to year
    let rate = randFloat(0.011, 0.022);

    for (let i = 0; i < years; i++) {
        const year = endYear - (years - 1) + i;

        if (i > 0) {
            // Occasional drop (about 1 in 8 years), otherwise growth
            const growth =
                Math.random() < 0.12
                    ? randFloat(-0.05, -0.01)
                    : randFloat(0.01, 0.09);

            land = roundTo(land * (1 + growth + randFloat(-0.01, 0.02)), 100);
            additions = roundTo(additions * (1 + growth), 100);
            rate = Math.max(0.008, rate * randFloat(0.97, 1.03));
        }

        const tax = roundTo((land + additions) * rate, 1);

        rows.push({
            propertyId,
            year,
            tax: tax.toFixed(2),
            landValue: land.toFixed(2),
            improvementValue: additions.toFixed(2),
        });
    }

    return rows;
}

async function seedTaxHistory() {
    const properties = await db
        .select({
            id: property.id,
            areaSqft: property.livingAreaSqft,
        })
        .from(property);

    if (properties.length === 0) {
        console.log('No properties found, nothing to seed.');
        return;
    }

    // Latest tax year is last year, since the current year is usually not billed yet
    const endYear = new Date().getFullYear() - 1;

    const rows: NewTax[] = [];

    for (const p of properties) {
        const area = p.areaSqft ? Number(p.areaSqft) : null;
        rows.push(...buildTaxHistory(p.id, area, endYear));
    }

    // Start clean so re-running doesn't violate the (propertyId, year) unique index
    await db.delete(taxHistory);

    const CHUNK = 500;
    for (let i = 0; i < rows.length; i += CHUNK) {
        await db.insert(taxHistory).values(rows.slice(i, i + CHUNK));
    }

    console.log(
        `Seeded ${rows.length} tax history rows for ${properties.length} properties.`,
    );
}

seedTaxHistory()
    .then(() => process.exit(0))
    .catch((err) => {
        console.error(err);
        process.exit(1);
    });
