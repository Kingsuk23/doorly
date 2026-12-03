import { cn } from 'cn';
import { X } from 'lucide-react';

type Option = {
    label: string;
    value: string;
};

interface ChipSelectProps {
    className?: string;
    options: Option[];
    selectedValues: string[];
    onChange: (values: string[]) => void;
}

const ChipSelect = ({
    onChange,
    options,
    selectedValues,
    className,
}: ChipSelectProps) => {
    const toggleValue = (value: string) => {
        if (selectedValues.includes(value)) {
            onChange(selectedValues.filter((item) => item !== value));
        } else {
            onChange([...selectedValues, value]);
        }
    };
    return (
        <div className={cn('flex flex-wrap gap-2', className)}>
            {options.map(({ value, label }) => {
                const selected = selectedValues.includes(value);

                return (
                    <button
                        key={value}
                        type="button"
                        className={cn(
                            'flex shrink-0 items-center gap-x-1 rounded-md border border-border-mute px-3 py-2 text-base cursor-pointer',
                            selected && 'border-black/50 bg-black/5',
                        )}
                        onClick={() => toggleValue(value)}
                        aria-pressed={selected}
                    >
                        {label}

                        {selected && (
                            <X
                                size={20}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onChange(
                                        selectedValues.filter(
                                            (item) => item !== value,
                                        ),
                                    );
                                }}
                                aria-hidden
                            />
                        )}
                    </button>
                );
            })}
        </div>
    );
};

export default ChipSelect;
