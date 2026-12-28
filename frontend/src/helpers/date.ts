import { format, isThisYear, isToday, isYesterday } from 'date-fns';

export function formatDate(datestr: string) {
    const date = new Date(datestr)

    if (isToday(date)) {
        return "Today"
    } else if (isYesterday(date)) {
        return "Yesterday"
    } else if (isThisYear(date)) {
        return format(date, 'do MMM')
    } else {
        return format(date, 'do MMM yyyy')
    }
}

export function formatDateFull(datestr: string) {
    const date = new Date(datestr)
    return format(date, 'EEEE do MMMM yyyy')
}