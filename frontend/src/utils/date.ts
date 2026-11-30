const pad = (n: number) => n.toString().padStart(2, '0');

// Format expected by <input type="datetime-local"> and the backend's LocalDateTime: yyyy-MM-ddTHH:mm
export const toLocalInputValue = (date: Date) =>
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;

export const overlaps = (startA: Date, endA: Date, startB: Date, endB: Date) =>
    startA < endB && startB < endA;

export const isBetween = (time: number, start: string, end: string) =>
    new Date(start).getTime() <= time && time < new Date(end).getTime();

export const startOfWeek = (date: Date) => {
    const result = new Date(date);
    const day = (result.getDay() + 6) % 7; // Monday = 0
    result.setDate(result.getDate() - day);
    result.setHours(0, 0, 0, 0);
    return result;
};
