'use client';

import { cn } from 'cn';
import {
    Building,
    Car,
    ChevronDown,
    ChevronUp,
    Home,
    Ruler,
    Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { format } from 'date-fns';

import Panel from '@/components/shared/panel';
import { PropertyFact } from './property-fact';
import { moneyFormatter } from '@/lib/money-formater';

interface ListingAboutProps {
    description: string | null | undefined;
    property_type: string | null | undefined;
    build_year: number | null | undefined;
    lot_size: string | null | undefined;
    price_per_sqft: string | null | undefined;
    garage: number | null | undefined;
    agent_name: string | undefined;
    contact_email: string | undefined;
    broker_name: string | undefined;
    listed_at: Date | undefined | null;
}

const ListingAbout = ({
    description,
    build_year,
    garage,
    lot_size,
    price_per_sqft,
    property_type,
    agent_name,
    contact_email,
    broker_name,
    listed_at,
}: ListingAboutProps) => {
    const [extend, setExtend] = useState(false);

    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold">About</h2>
                <div className="flex flex-col gap-0.5">
                    <p
                        className={cn(
                            'tex-base text-primary',
                            !extend && 'line-clamp-4',
                        )}
                    >
                        {description}
                    </p>
                    {description?.length === 200 && (
                        <button
                            className="font-semibold items-center flex gap-1 cursor-pointer mt-1"
                            onClick={() => setExtend((prev) => !prev)}
                        >
                            {extend ? 'Show less' : 'Show more'}
                            {extend ? <ChevronUp /> : <ChevronDown />}
                        </button>
                    )}
                </div>
                <div className="grid md:grid-cols-3 grid-cols-2 gap-3">
                    {property_type && (
                        <PropertyFact
                            icon={Home}
                            label="Property type"
                            value={property_type}
                        />
                    )}
                    {build_year && (
                        <PropertyFact
                            icon={Wrench}
                            label="Build year"
                            value={String(build_year)}
                        />
                    )}
                    {lot_size && (
                        <PropertyFact
                            icon={Building}
                            label="Lot size"
                            value={`${lot_size} sq ft`}
                        />
                    )}
                    {price_per_sqft && (
                        <PropertyFact
                            icon={Ruler}
                            label="Price per sq ft"
                            value={`${moneyFormatter.format(Number(price_per_sqft))}`}
                        />
                    )}
                    {garage && (
                        <PropertyFact
                            icon={Car}
                            label="Parking"
                            value={`${garage} car garage`}
                        />
                    )}
                </div>
                <div>
                    <p className="text-sm">
                        Listing by {agent_name} &bull;{' '}
                        {broker_name && broker_name}
                    </p>
                    <p className="text-sm">Contact: {contact_email}</p>
                </div>

                {listed_at && (
                    <p className="text-sm">
                        Listing updated: {format(listed_at, 'MMM d, yyy')} at{' '}
                        {format(listed_at, 'h:mm a')}
                    </p>
                )}
            </div>
        </Panel>
    );
};

export default ListingAbout;
