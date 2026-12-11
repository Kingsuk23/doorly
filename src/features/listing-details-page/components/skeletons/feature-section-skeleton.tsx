import { Skeleton } from '@/components/ui/skeleton';

const FeaturesSectionSkeleton = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    return (
        <section className="flex flex-col gap-2">
            <Skeleton className="h-3.5 w-25" />
            {children}
        </section>
    );
};

export default FeaturesSectionSkeleton;
