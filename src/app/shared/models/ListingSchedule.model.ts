import { DayTimes } from "./DayTimes.model";
import { Deals } from "./deals.model";
import { Music } from "./Music.model";

export interface ListingSchedule {
    day: Date;
    deals: Deals[];
    event: ScheduleEvent;
    price: number;
    people: number;
    musics: Music[];
    hasEvent: boolean;
    isOpen: boolean;
    dayTimes: DayTimes[];
    workingHours: string;
}

export interface ScheduleEvent {
    eventName: string;
    eventImg: string;
    eventText: string;
}
