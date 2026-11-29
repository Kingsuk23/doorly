import { db } from '..';
import { featureCategory } from '../schemas/feature-category-db-schema';
import { feature } from '../schemas/feature-db-schema';
import { property } from '../schemas/property-db-schema';
import { propertyFeature } from '../schemas/property-features-db-schema';

const seedData = [
    {
        name: 'Interior',
        slug: 'interior',
        icon: 'sofa',
        sortOrder: 1,
        features: [
            {
                name: 'Air Conditioning',
                slug: 'air-conditioning',
                isSearchable: true,
            },
            {
                name: 'Central Heating',
                slug: 'central-heating',
                isSearchable: true,
            },
            { name: 'Furnished', slug: 'furnished', isSearchable: true },
            {
                name: 'Walk-in Closet',
                slug: 'walk-in-closet',
                isSearchable: false,
            },
        ],
    },
    {
        name: 'Outdoor',
        slug: 'outdoor',
        icon: 'trees',
        sortOrder: 2,
        features: [
            { name: 'Balcony', slug: 'balcony', isSearchable: true },
            { name: 'Garden', slug: 'garden', isSearchable: true },
            {
                name: 'Swimming Pool',
                slug: 'swimming-pool',
                isSearchable: true,
            },
            { name: 'Parking', slug: 'parking', isSearchable: true },
        ],
    },
    {
        name: 'Security',
        slug: 'security',
        icon: 'shield-check',
        sortOrder: 3,
        features: [
            { name: 'CCTV', slug: 'cctv', isSearchable: false },
            {
                name: '24/7 Security',
                slug: '24-7-security',
                isSearchable: true,
            },
            {
                name: 'Gated Community',
                slug: 'gated-community',
                isSearchable: true,
            },
        ],
    },
    {
        name: 'Amenities',
        slug: 'amenities',
        icon: 'dumbbell',
        sortOrder: 4,
        features: [
            { name: 'Gym', slug: 'gym', isSearchable: true },
            { name: 'Elevator', slug: 'elevator', isSearchable: true },
            { name: 'Pet Friendly', slug: 'pet-friendly', isSearchable: true },
        ],
    },
];

async function seedFeatures() {
    // 1. Categories
    await db
        .insert(featureCategory)
        .values(seedData.map(({ features, ...category }) => category))
        .onConflictDoNothing({ target: featureCategory.slug });

    // fetch ids (works on re-runs too)
    const categories = await db.select().from(featureCategory);
    const categoryIdBySlug = new Map(categories.map((c) => [c.slug, c.id]));

    // 2. Features
    const featureRows = seedData.flatMap((c) =>
        c.features.map((f) => ({
            ...f,
            categoryId: categoryIdBySlug.get(c.slug)!,
        })),
    );

    await db
        .insert(feature)
        .values(featureRows)
        .onConflictDoNothing({ target: feature.slug });

    // 3. Link existing properties to features
    const properties = await db.select({ id: property.id }).from(property);
    const features = await db.select({ id: feature.id }).from(feature);

    const links = properties.flatMap((p) => {
        // pick 3 to 8 random features per property
        const count = 3 + Math.floor(Math.random() * 6);
        const picked = [...features]
            .sort(() => Math.random() - 0.5)
            .slice(0, count);

        return picked.map((f) => ({ propertyId: p.id, featureId: f.id }));
    });

    // insert in chunks to stay under Postgres' parameter limit
    const chunkSize = 1000;
    for (let i = 0; i < links.length; i += chunkSize) {
        await db
            .insert(propertyFeature)
            .values(links.slice(i, i + chunkSize))
            .onConflictDoNothing(); // composite PK (propertyId, featureId)
    }

    console.log(
        `Seeded ${categories.length} categories, ${features.length} features, ${links.length} property links`,
    );
}

seedFeatures()
    .catch((err) => {
        console.error(err);
        process.exit(1);
    })
    .then(() => process.exit(0));
