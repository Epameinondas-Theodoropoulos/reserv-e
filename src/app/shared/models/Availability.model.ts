import { DayTimes } from "./DayTimes.model";

export interface Availability {
    availability: boolean;
    date: Date;
    dayTimes: DayTimes[];
    // isOpen: boolean;
}

export interface DealsAvailability {
    availability: boolean;
    dayTimes: DayTimes[]; // only in rakadika will be filled. For the others stores is empty array
}