import { capitalizeFirstLetter } from '@/lib/capitalize-first-latter';
import type { LucideIcon } from 'lucide-react';

interface PropertyFactProps {
    icon: LucideIcon;
    value: string;
    label: string;
}

export function PropertyFact({ icon: Icon, value, label }: PropertyFactProps) {
    return (
        <div className="flex w-full items-center gap-2 rounded-md bg-neutral-50 p-3">
            <Icon aria-hidden className="size-5 shrink-0" />
            <div className="flex min-w-0 flex-col">
                <p className="truncate">{capitalizeFirstLetter(value)}</p>
                <span className="text-sm text-muted-foreground">{label}</span>
            </div>
        </div>
    );
}
