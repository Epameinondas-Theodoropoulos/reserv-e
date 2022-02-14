import { Weekday } from 'rrule';

export interface Days {
    id: number, 
    value: string, 
    rruleDay: Weekday
}