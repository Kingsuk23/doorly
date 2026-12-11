import toast from 'react-hot-toast';
import { cn } from 'cn';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import React, { useMemo, useState } from 'react';
import { TOUR_TYPE } from '../../constants/tour-type';
import { useSlider } from '@/hooks/use-slider';
import { getNextDays } from '@/lib/get-next-days';
import DateBox from '../date-box';
import { addMinutes, format, isValid, parse } from 'date-fns';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { TIME_SLOTS } from '../../constants/time-slot';
import { useNav } from '@/hooks/use-nav';
import { ChevronLeft, ChevronRight, Loader } from 'lucide-react';
import { bookTour, deleteTour } from '../../actions/tour-actions';
import { useMutation } from '@tanstack/react-query';

interface BookTourModalProps {
    open: boolean;
    onOpenChange: React.Dispatch<React.SetStateAction<boolean>>;
    agentUserId: string;
    propertyId: string;
    tourId: string;
    setTourId: React.Dispatch<React.SetStateAction<string | null>>;
}

const BookTourModal = ({
    onOpenChange,
    open,
    agentUserId,
    propertyId,
    tourId,
    setTourId,
}: BookTourModalProps) => {
    const nextTwoWeekDates = getNextDays(new Date(), 14).map(
        (d) => d.toISOString().split('T')[0],
    );

    const [currentTourType, setCurrentTourType] = useState<
        'in-person' | 'virtual'
    >('in-person');
    const [currentBookDate, setCurrentBookDate] = useState(nextTwoWeekDates[0]);
    const [tourTime, setTourTime] = useState('09:00');

    const startDate = parse(tourTime, 'HH:mm', new Date(currentBookDate));
    const endDate = isValid(startDate) ? addMinutes(startDate, 45) : null;

    const endTime = endDate ? format(endDate, 'HH:mm') : undefined;

    const { mutate, isPending } = useMutation({
        mutationFn: () =>
            bookTour({
                tourId,
                propertyId,
                agentId: agentUserId,
                startTime: tourTime,
                date: currentBookDate,
                endTime,
                tourType: currentTourType,
            }),

        onSuccess: (data) => {
            if (!data.success) {
                toast.error(data.error.message);
                return;
            }
            setTourId(null);
            onOpenChange(false);
            toast.success('Successfully booked your tour');
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    const { handleNav, navRef, canScrollLeft, canScrollRight } = useNav(500);

    const currentTabIndex = useMemo(
        () => TOUR_TYPE.findIndex((item) => item.value === currentTourType),
        [currentTourType],
    );

    const { buttonRefs, indicator, tabRef } = useSlider(currentTabIndex);

    const findTimeLabel = TIME_SLOTS.find((item) => item.value === tourTime);

    const handleOpenClose = async () => {
        await deleteTour({ agentId: agentUserId, propertyId, tourId });
        setTourId(null);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenClose}>
            <DialogContent className="flex max-h-[90vh] h-[90vh] flex-col justify-between overflow-hidden md:w-[60vw] w-[90vw] max-w-none sm:max-w-none">
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-2xl font-semibold">Pick a date</h2>
                        <div className="relative w-full">
                            <div
                                ref={navRef}
                                className="flex w-full items-center gap-3 overflow-x-auto scrollbar-none scroll-smooth px-1 py-1"
                            >
                                {nextTwoWeekDates.map((d) => (
                                    <DateBox
                                        key={d}
                                        date={format(d, 'd')}
                                        dayName={format(d, 'EEEE')}
                                        month={format(d, 'MMM')}
                                        isActive={d === currentBookDate}
                                        onClick={() => setCurrentBookDate(d)}
                                    />
                                ))}
                            </div>

                            {canScrollLeft && (
                                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 md:flex w-16 items-center bg-linear-to-r from-background to-transparent hidden">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="icon-lg"
                                        aria-label="Scroll dates left"
                                        className="pointer-events-auto rounded-full"
                                        onClick={() => handleNav('left')}
                                    >
                                        <ChevronLeft />
                                    </Button>
                                </div>
                            )}

                            {canScrollRight && (
                                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 md:flex w-16 items-center justify-end bg-linear-to-l from-background to-transparent hidden">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="icon-lg"
                                        aria-label="Scroll dates right"
                                        className="pointer-events-auto rounded-full"
                                        onClick={() => handleNav('right')}
                                    >
                                        <ChevronRight />
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h2 className="text-2xl font-semibold">Pick a time</h2>
                        <Select
                            value={tourTime}
                            onValueChange={(value) =>
                                setTourTime(value as string)
                            }
                            items={TIME_SLOTS}
                        >
                            <SelectTrigger
                                id="time_slot"
                                className="w-full h-10"
                            >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectGroup>
                                        {TIME_SLOTS.map((t) => (
                                            <SelectItem
                                                key={t.label}
                                                value={t.value}
                                            >
                                                {t.label}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>

                    <div
                        className="relative flex w-full items-center gap-x-2 overflow-x-auto no-scrollbar text-base"
                        ref={tabRef}
                    >
                        {TOUR_TYPE.map((type, index) => {
                            const isActive = currentTourType === type.value;

                            return (
                                <button
                                    key={type.label}
                                    ref={(el) => {
                                        buttonRefs.current[index] = el;
                                    }}
                                    onClick={() =>
                                        setCurrentTourType(
                                            type.value as
                                                | 'in-person'
                                                | 'virtual',
                                        )
                                    }
                                    className={cn(
                                        'relative z-10 cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                        isActive
                                            ? 'text-primary-foreground'
                                            : 'text-muted-foreground hover:text-foreground',
                                    )}
                                >
                                    {type.label}
                                </button>
                            );
                        })}
                        <div
                            className={cn(
                                'pointer-events-none absolute top-0 bottom-0 left-0 z-0 rounded-full transition-all duration-300 ease-out bg-primary',
                                indicator.width === 0 && 'opacity-0',
                            )}
                            style={{
                                width: indicator.width,
                                transform: `translateX(${indicator.left}px)`,
                            }}
                        />
                    </div>
                </div>
                <div className="flex flex-col gap-4">
                    <Button
                        type="button"
                        className="h-10 "
                        onClick={() => mutate()}
                    >
                        {isPending && <Loader className="animate-spin" />} Book
                    </Button>

                    <div className="flex justify-between items-center">
                        <div className="flex flex-col items-center gap-1">
                            <span className="text-sm">Date</span>
                            <p className="font-bold">
                                {format(currentBookDate, 'EEE, MMM d')}
                            </p>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <span className="text-sm">Start time</span>
                            <p className="font-bold">{findTimeLabel?.label}</p>
                        </div>

                        <div className="flex flex-col items-center gap-1">
                            <span className="text-sm">End time</span>
                            <p className="font-bold">
                                {endDate ? format(endDate, 'h:mm a') : '—'}
                            </p>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default BookTourModal;
