import { format, isThisYear, isToday, isYesterday } from 'date-fns';

export function formatDate(datestr: string) {
    const date = new Date(datestr)

    if (isToday(date)) {
        return "Today"
    } else if (isYesterday(date)) {
        return "Yesterday"
    } else if (isThisYear(date)) {
        return format(date, 'd MMM')
    } else {
        return format(date, 'd MMM yyyy')
    }
}