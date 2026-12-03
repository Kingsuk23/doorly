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
            { name: 'Fireplace', slug: 'fireplace', isSearchable: true },
            {
                name: 'Hardwood Floors',
                slug: 'hardwood-floors',
                isSearchable: true,
            },
            {
                name: 'Tile Flooring',
                slug: 'tile-flooring',
                isSearchable: false,
            },
            { name: 'Laundry Room', slug: 'laundry-room', isSearchable: true },
            {
                name: 'Built-in Wardrobes',
                slug: 'built-in-wardrobes',
                isSearchable: false,
            },
            {
                name: 'Open Floor Plan',
                slug: 'open-floor-plan',
                isSearchable: true,
            },
            {
                name: 'High Ceilings',
                slug: 'high-ceilings',
                isSearchable: true,
            },
            {
                name: 'Granite Countertops',
                slug: 'granite-countertops',
                isSearchable: false,
            },
            {
                name: 'Stainless Steel Appliances',
                slug: 'stainless-steel-appliances',
                isSearchable: false,
            },
            {
                name: 'Kitchen Island',
                slug: 'kitchen-island',
                isSearchable: true,
            },
            {
                name: 'Walk-in Pantry',
                slug: 'walk-in-pantry',
                isSearchable: false,
            },
            { name: 'Home Office', slug: 'home-office', isSearchable: true },
            {
                name: 'Smart Home System',
                slug: 'smart-home-system',
                isSearchable: true,
            },
            {
                name: 'Double Glazed Windows',
                slug: 'double-glazed-windows',
                isSearchable: false,
            },
            { name: 'Skylights', slug: 'skylights', isSearchable: false },
            {
                name: 'Ensuite Bathroom',
                slug: 'ensuite-bathroom',
                isSearchable: true,
            },
        ],
    },
    {
        name: 'Exterior',
        slug: 'exterior',
        icon: 'house',
        sortOrder: 2,
        features: [
            { name: 'Brick Facade', slug: 'brick-facade', isSearchable: false },
            { name: 'Stone Facade', slug: 'stone-facade', isSearchable: false },
            {
                name: 'Stucco Finish',
                slug: 'stucco-finish',
                isSearchable: false,
            },
            { name: 'Wood Siding', slug: 'wood-siding', isSearchable: false },
            { name: 'Vinyl Siding', slug: 'vinyl-siding', isSearchable: false },
            { name: 'Metal Roof', slug: 'metal-roof', isSearchable: false },
            { name: 'Tile Roof', slug: 'tile-roof', isSearchable: false },
            { name: 'Shingle Roof', slug: 'shingle-roof', isSearchable: false },
            {
                name: 'Concrete Driveway',
                slug: 'concrete-driveway',
                isSearchable: false,
            },
            { name: 'Front Porch', slug: 'front-porch', isSearchable: true },
            {
                name: 'Covered Entry',
                slug: 'covered-entry',
                isSearchable: false,
            },
            { name: 'Solar Panels', slug: 'solar-panels', isSearchable: true },
            {
                name: 'Storm Shutters',
                slug: 'storm-shutters',
                isSearchable: false,
            },
            {
                name: 'Impact Windows',
                slug: 'impact-windows',
                isSearchable: false,
            },
            { name: 'Carport', slug: 'carport', isSearchable: true },
            {
                name: 'Detached Garage',
                slug: 'detached-garage',
                isSearchable: true,
            },
            { name: 'Guest House', slug: 'guest-house', isSearchable: true },
            { name: 'Storage Shed', slug: 'storage-shed', isSearchable: false },
            {
                name: 'Boundary Wall',
                slug: 'boundary-wall',
                isSearchable: false,
            },
            {
                name: 'Landscaped Front Yard',
                slug: 'landscaped-front-yard',
                isSearchable: false,
            },
        ],
    },
    {
        name: 'Outdoor',
        slug: 'outdoor',
        icon: 'trees',
        sortOrder: 3,
        features: [
            { name: 'Balcony', slug: 'balcony', isSearchable: true },
            { name: 'Garden', slug: 'garden', isSearchable: true },
            {
                name: 'Swimming Pool',
                slug: 'swimming-pool',
                isSearchable: true,
            },
            { name: 'Parking', slug: 'parking', isSearchable: true },
            { name: 'Terrace', slug: 'terrace', isSearchable: true },
            {
                name: 'Rooftop Terrace',
                slug: 'rooftop-terrace',
                isSearchable: true,
            },
            { name: 'Patio', slug: 'patio', isSearchable: true },
            { name: 'Deck', slug: 'deck', isSearchable: true },
            { name: 'BBQ Area', slug: 'bbq-area', isSearchable: true },
            {
                name: 'Outdoor Kitchen',
                slug: 'outdoor-kitchen',
                isSearchable: false,
            },
            {
                name: 'Covered Parking',
                slug: 'covered-parking',
                isSearchable: true,
            },
            {
                name: 'Private Garage',
                slug: 'private-garage',
                isSearchable: true,
            },
            { name: 'Playground', slug: 'playground', isSearchable: false },
            { name: 'Fire Pit', slug: 'fire-pit', isSearchable: false },
            {
                name: 'Sprinkler System',
                slug: 'sprinkler-system',
                isSearchable: false,
            },
            { name: 'Hot Tub', slug: 'hot-tub', isSearchable: true },
            { name: 'Pergola', slug: 'pergola', isSearchable: false },
            {
                name: 'Outdoor Lighting',
                slug: 'outdoor-lighting',
                isSearchable: false,
            },
            { name: 'Fenced Yard', slug: 'fenced-yard', isSearchable: true },
            { name: 'Greenhouse', slug: 'greenhouse', isSearchable: false },
        ],
    },
    {
        name: 'Views',
        slug: 'views',
        icon: 'mountain',
        sortOrder: 4,
        features: [
            { name: 'Ocean View', slug: 'ocean-view', isSearchable: true },
            { name: 'Lake View', slug: 'lake-view', isSearchable: true },
            { name: 'River View', slug: 'river-view', isSearchable: true },
            {
                name: 'Mountain View',
                slug: 'mountain-view',
                isSearchable: true,
            },
            { name: 'City View', slug: 'city-view', isSearchable: true },
            { name: 'Skyline View', slug: 'skyline-view', isSearchable: true },
            { name: 'Park View', slug: 'park-view', isSearchable: true },
            { name: 'Garden View', slug: 'garden-view', isSearchable: false },
            { name: 'Pool View', slug: 'pool-view', isSearchable: false },
            {
                name: 'Golf Course View',
                slug: 'golf-course-view',
                isSearchable: true,
            },
            { name: 'Sunset View', slug: 'sunset-view', isSearchable: false },
            { name: 'Forest View', slug: 'forest-view', isSearchable: false },
            { name: 'Valley View', slug: 'valley-view', isSearchable: false },
            { name: 'Canal View', slug: 'canal-view', isSearchable: false },
            { name: 'Waterfront', slug: 'waterfront', isSearchable: true },
            { name: 'Beachfront', slug: 'beachfront', isSearchable: true },
            {
                name: 'Panoramic View',
                slug: 'panoramic-view',
                isSearchable: true,
            },
            { name: 'Street View', slug: 'street-view', isSearchable: false },
            {
                name: 'Courtyard View',
                slug: 'courtyard-view',
                isSearchable: false,
            },
            { name: 'Hill View', slug: 'hill-view', isSearchable: false },
        ],
    },
    {
        name: 'Security',
        slug: 'security',
        icon: 'shield-check',
        sortOrder: 5,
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
            { name: 'Alarm System', slug: 'alarm-system', isSearchable: true },
            { name: 'Intercom', slug: 'intercom', isSearchable: false },
            {
                name: 'Video Doorbell',
                slug: 'video-doorbell',
                isSearchable: false,
            },
            { name: 'Smart Locks', slug: 'smart-locks', isSearchable: false },
            {
                name: 'Smoke Detectors',
                slug: 'smoke-detectors',
                isSearchable: false,
            },
            { name: 'Fire Alarm', slug: 'fire-alarm', isSearchable: false },
            {
                name: 'Fire Sprinklers',
                slug: 'fire-sprinklers',
                isSearchable: false,
            },
            {
                name: 'Perimeter Fence',
                slug: 'perimeter-fence',
                isSearchable: false,
            },
            {
                name: 'Controlled Access',
                slug: 'controlled-access',
                isSearchable: true,
            },
            {
                name: 'Security Lighting',
                slug: 'security-lighting',
                isSearchable: false,
            },
            { name: 'Panic Button', slug: 'panic-button', isSearchable: false },
            { name: 'Safe Room', slug: 'safe-room', isSearchable: false },
            {
                name: 'Biometric Access',
                slug: 'biometric-access',
                isSearchable: false,
            },
            {
                name: 'Motion Sensors',
                slug: 'motion-sensors',
                isSearchable: false,
            },
            {
                name: 'Emergency Exit',
                slug: 'emergency-exit',
                isSearchable: false,
            },
        ],
    },
    {
        name: 'Amenities',
        slug: 'amenities',
        icon: 'dumbbell',
        sortOrder: 6,
        features: [
            { name: 'Gym', slug: 'gym', isSearchable: true },
            { name: 'Elevator', slug: 'elevator', isSearchable: true },
            { name: 'Pet Friendly', slug: 'pet-friendly', isSearchable: true },
            { name: 'Concierge', slug: 'concierge', isSearchable: true },
            { name: 'Sauna', slug: 'sauna', isSearchable: true },
            { name: 'Steam Room', slug: 'steam-room', isSearchable: false },
            { name: 'Clubhouse', slug: 'clubhouse', isSearchable: true },
            {
                name: 'Business Center',
                slug: 'business-center',
                isSearchable: false,
            },
            {
                name: 'Co-working Space',
                slug: 'co-working-space',
                isSearchable: true,
            },
            { name: 'Tennis Court', slug: 'tennis-court', isSearchable: true },
            {
                name: 'Basketball Court',
                slug: 'basketball-court',
                isSearchable: false,
            },
            {
                name: 'Jogging Track',
                slug: 'jogging-track',
                isSearchable: false,
            },
            {
                name: 'Community Pool',
                slug: 'community-pool',
                isSearchable: true,
            },
            { name: 'Spa', slug: 'spa', isSearchable: true },
            { name: 'Cinema Room', slug: 'cinema-room', isSearchable: false },
            {
                name: 'Rooftop Lounge',
                slug: 'rooftop-lounge',
                isSearchable: true,
            },
            {
                name: 'Guest Parking',
                slug: 'guest-parking',
                isSearchable: false,
            },
            { name: 'EV Charging', slug: 'ev-charging', isSearchable: true },
            { name: 'Bike Storage', slug: 'bike-storage', isSearchable: false },
            {
                name: 'Backup Generator',
                slug: 'backup-generator',
                isSearchable: true,
            },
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
