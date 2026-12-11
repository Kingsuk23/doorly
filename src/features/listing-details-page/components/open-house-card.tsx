import { formatRange } from '@/lib/time-range-format';
import { CalendarDays, Clock } from 'lucide-react';

interface OpenHouseCardProps {
    date: string;
    startTime: string;
    endTime: string;
}

const OpenHouseCard = ({ date, startTime, endTime }: OpenHouseCardProps) => {
    const time = formatRange(startTime, endTime);
    return (
        <div className="p-4 flex flex-col gap-4 border border-border-mute rounded-xl w-60 shrink-0">
            <div className="flex gap-2 items-center">
                <CalendarDays size={16} className="text-text-secondary" />
                <p className="text-base">{date}</p>
            </div>
            <div className="flex gap-2 items-center">
                <Clock size={16} className="text-text-secondary" />
                <p className="text-base">{time}</p>
            </div>
        </div>
    );
};

export default OpenHouseCard;
