import { format, parse } from 'date-fns';

export const formatRange = (start: string, end: string) => {
    const s = parse(start, 'HH:mm:ss', new Date());
    const e = parse(end, 'HH:mm:ss', new Date());

    return `${format(s, 'h:mm a')} - ${format(e, 'h:mm a')}`;
};
