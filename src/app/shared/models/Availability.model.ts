import { DayTimes } from "./DayTimes.model";

export interface Availability {
    availability: boolean;
    date: Date;
    dayTimes: DayTimes[];
    isOpen: boolean;
}