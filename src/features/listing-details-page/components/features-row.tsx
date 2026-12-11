import React from 'react';

const FeaturesRow = ({
    label,
    value,
}: {
    label: string;
    value?: React.ReactNode;
}) => {
    if (value == null || value === '') return null;
    return (
        <p className="text-sm">
            <span className="text-muted-foreground">{label}: </span>
            {value}
        </p>
    );
};

export default FeaturesRow;
