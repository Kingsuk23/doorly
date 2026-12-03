'use client';

import { cn } from 'cn';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface CalloutProps {
    CallOutState?: boolean;
    children: React.ReactNode;
    title: string;
    className?: string;
    selectionStatus?: string;
}

const Callout = ({
    CallOutState = false,
    children,
    title,
    className,
    selectionStatus,
}: CalloutProps) => {
    const [openCallOut, setOpenCallOut] = useState(CallOutState);

    return (
        <div className="flex flex-col">
            <button
                type="button"
                className={cn(
                    'flex w-full items-center justify-between cursor-pointer',
                    className,
                )}
                onClick={() => setOpenCallOut((prev) => !prev)}
                aria-expanded={openCallOut}
            >
                <div className="flex items-center gap-x-2">
                    <span className="text-base font-semibold text-primary">
                        {title}
                    </span>
                </div>

                <div className="flex items-center gap-x-2">
                    {selectionStatus && (
                        <span className="text-muted-foreground truncate max-w-45 ">
                            {selectionStatus}
                        </span>
                    )}

                    {openCallOut ? (
                        <ChevronUp
                            width={20}
                            height={20}
                            className="text-muted-foreground"
                        />
                    ) : (
                        <ChevronDown
                            width={20}
                            height={20}
                            className="text-muted-foreground"
                        />
                    )}
                </div>
            </button>

            <div
                className={cn(
                    'grid transition-[grid-template-rows,opacity] duration-200 ease-in-out',
                    openCallOut
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0',
                )}
            >
                <div
                    className={cn(
                        'min-h-0',
                        openCallOut
                            ? 'overflow-visible pt-4'
                            : 'overflow-hidden',
                    )}
                >
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Callout;
