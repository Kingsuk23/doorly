import React from 'react';

const FeaturesSection = ({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) => {
    return (
        <section className="flex flex-col gap-2">
            <h3 className="text-lg font-semibold">{title}</h3>
            {children}
        </section>
    );
};

export default FeaturesSection;
