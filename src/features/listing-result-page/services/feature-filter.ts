import { db } from '@/db';
import { and, eq, inArray, sql } from 'drizzle-orm';
import { property } from '@/db/schemas/property-db-schema';
import { propertyFeature } from '@/db/schemas/property-features-db-schema';
import { feature } from '@/db/schemas/feature-db-schema';
import { featureCategory } from '@/db/schemas/feature-category-db-schema';

export function buildFeatureFilter(
    categorySlug: 'interior' | 'exterior' | 'views',
    slugs: string[],
) {
    if (!slugs.length) return undefined;

    return inArray(
        property.id,
        db
            .select({ id: propertyFeature.propertyId })
            .from(propertyFeature)
            .innerJoin(feature, eq(feature.id, propertyFeature.featureId))
            .innerJoin(
                featureCategory,
                and(
                    eq(featureCategory.id, feature.categoryId),
                    eq(featureCategory.slug, categorySlug),
                ),
            )
            .where(
                and(inArray(feature.slug, slugs), eq(feature.isActive, true)),
            )
            .groupBy(propertyFeature.propertyId)
            .having(sql`count(distinct ${feature.id}) = ${slugs.length}`),
    );
}
