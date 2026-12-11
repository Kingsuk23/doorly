import { cn } from 'cn';

interface DateBoxProps {
    dayName: string;
    date: string;
    month: string;
    isActive?: boolean;
    onClick: () => void;
}

const DateBox = ({ date, dayName, month, isActive, onClick }: DateBoxProps) => {
    return (
        <button
            className={cn(
                'flex flex-col gap-1 items-center justify-center border border-border h-22 w-20 rounded-md shrink-0 cursor-pointer',
                isActive === true
                    ? 'bg-primary border-primary text-primary-foreground'
                    : ' hover:bg-muted hover:border-primary-foreground',
            )}
            onClick={onClick}
        >
            <p>{dayName}</p>
            <p className="text-2xl font-bold">{date}</p>
            <p>{month}</p>
        </button>
    );
};

export default DateBox;
