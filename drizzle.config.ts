import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    out: './drizzle',
    schema: [
        './src/db/schemas/user-db-schema.ts',
        './src/db/schemas/account-db-schema.ts',
        './src/db/schemas/session-db-schema.ts',
        './src/db/schemas/verification-db-schema.ts',
        './src/db/schemas/property-type-db-schema.ts',
        './src/db/schemas/property-step-progress-db-schema.ts',
        './src/db/schemas/property-member-db-schema.ts',
        './src/db/schemas/property-db-schema.ts',
        './src/db/schemas/address-db-schema.ts',
        './src/db/schemas/location-db-schema.ts',
        './src/db/schemas/agent-db-schema.ts',
        './src/db/schemas/broker-db-schema.ts',
        './src/db/schemas/property-agent-invite-db-schema.ts',
        './src/db/schemas/listing-db-schema.ts',
        './src/db/schemas/listing-step-progress-db-schema.ts',
        './src/db/schemas/media-db-schema.ts',
        './src/db/schemas/featured-listing-db-schema.ts',
        './src/db/schemas/feature-category-db-schema.ts',
        './src/db/schemas/feature-db-schema.ts',
        './src/db/schemas/property-features-db-schema.ts',
        './src/db/schemas/favorite-db-schema.ts',
        './src/db/schemas/save-search-db-schema.ts',
        './src/db/schemas/open-house-db-schema.ts',
        './src/db/schemas/sale-history-db-schema.ts',
        './src/db/schemas/tax-history-db-schema.ts',
        './src/db/schemas/tour-db-schema.ts',
    ],
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DATABASE_URL!,
    },
});
