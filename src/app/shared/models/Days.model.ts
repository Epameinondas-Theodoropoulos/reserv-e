import { Weekday } from 'rrule';

export interface Days {
    id: number, 
    value: string, 
    rruleDay: Weekday
}

export interface DailyDays {
    id: number, 
    value: string, 
    month: number
}