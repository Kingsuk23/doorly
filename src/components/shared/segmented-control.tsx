import { cn } from 'cn';

interface SegmentedControlProps {
    value: number;
    options: {
        label: string;
        value: number;
    }[];
    onChange: (value: number) => void;
    label: string;
}

const SegmentedControl = ({
    onChange,
    options,
    value,
    label,
}: SegmentedControlProps) => {
    return (
        <div className="flex flex-col gap-y-2">
            <span>{label}</span>
            <div role="radiogroup" aria-label={label} className="flex w-full">
                {options.map(({ label, value: optionValue }, idx) => (
                    <button
                        key={optionValue}
                        type="button"
                        role="radio"
                        aria-checked={value === optionValue}
                        className={cn(
                            'grow cursor-pointer border border-border border-r-0 py-2.5',
                            idx === 0 && 'rounded-bl-md rounded-tl-md',
                            idx === options.length - 1 &&
                                'rounded-br-md rounded-tr-md border-r',
                            value === optionValue &&
                                'border-r border-black/50 bg-muted font-medium',
                        )}
                        onClick={() => onChange(optionValue)}
                    >
                        {label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default SegmentedControl;
