export const getNextDays = (date: Date, days: number) => {
    const dates = Array.from({ length: days }, (_, i) => {
        const result = new Date(date);
        result.setDate(result.getDate() + i);
        return result;
    });

    return dates;
};
