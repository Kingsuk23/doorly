import { db } from '@/db';
import { property } from '@/db/schemas/property-db-schema';
import { saleHistory } from '@/db/schemas/sale-history-db-schema';
import { addDays, format, subYears } from 'date-fns';

type NewSale = typeof saleHistory.$inferInsert;

const rand = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

const roundTo = (n: number, step: number) => Math.round(n / step) * step;

const fmtDate = (d: Date) => format(d, 'yyyy-MM-dd');

function buildHistory(
    propertyId: string,
    areaSqft: number | null,
    basePrice: number,
): NewSale[] {
    const rows: NewSale[] = [];

    const perSqft = (price: number) =>
        areaSqft && areaSqft > 0 ? (price / areaSqft).toFixed(2) : null;

    const add = (date: Date, event: NewSale['event'], price: number | null) => {
        rows.push({
            propertyId,
            event_date: fmtDate(date),
            event,
            price: price !== null ? price.toFixed(2) : null,
            price_per_sqft: price !== null ? perSqft(price) : null,
        });
    };

    let cursor = new Date();
    let price = basePrice;

    const oldSales = rand(0, 2);
    const oldRows: { date: Date; price: number }[] = [];

    cursor = addDays(cursor, -rand(30, 540));
    const currentSaleDate = cursor;

    for (let i = 0; i < oldSales; i++) {
        const yearsBack = rand(1, 8);
        cursor = subYears(cursor, yearsBack);
        price = roundTo(price / Math.pow(1.06, yearsBack), 1000);
        oldRows.push({ date: cursor, price });
    }

    for (const sale of oldRows.reverse()) {
        add(
            addDays(sale.date, -rand(20, 60)),
            'listed',
            roundTo(sale.price * 1.04, 1000),
        );
        add(addDays(sale.date, -rand(5, 15)), 'pending', null);
        add(sale.date, 'sold', sale.price);
    }

    const listPrice = roundTo(basePrice * 1.03, 1000);
    const listedOn = addDays(currentSaleDate, -rand(25, 90));
    add(listedOn, 'listed', listPrice);

    let current = listPrice;
    const changes = rand(0, 2);
    for (let i = 0; i < changes; i++) {
        current = roundTo(current * (1 - rand(2, 5) / 100), 1000);
        add(addDays(listedOn, rand(7, 20) * (i + 1)), 'price_changed', current);
    }

    if (Math.random() < 0.6) {
        add(addDays(currentSaleDate, -rand(5, 15)), 'pending', null);
        add(currentSaleDate, 'sold', roundTo(basePrice, 1000));
    }

    return rows;
}

async function seedSaleHistory() {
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

    const rows: NewSale[] = [];

    for (const p of properties) {
        const area = p.areaSqft ? Number(p.areaSqft) : null;

        const basePrice =
            area && area > 0
                ? roundTo(area * rand(250, 550), 1000)
                : roundTo(rand(250_000, 1_200_000), 1000);

        rows.push(...buildHistory(p.id, area, basePrice));

        await db.delete(saleHistory);
    }

    const CHUNK = 500;
    for (let i = 0; i < rows.length; i += CHUNK) {
        await db.insert(saleHistory).values(rows.slice(i, i + CHUNK));
    }

    console.log(
        `Seeded ${rows.length} sale history rows for ${properties.length} properties.`,
    );
}

seedSaleHistory()
    .then(() => process.exit(0))
    .catch((err) => {
        console.error(err);
        process.exit(1);
    });
