import { DayTimes } from "./DayTimes.model";
import { Deals } from "./deals.model";
import { Music } from "./Music.model";

export interface ListingSchedule {
    // day: number;
    day: Date;
    deals: Deals[];
    event?: ScheduleEvent;
    price: number;
    person: number;
    musics: Music[];
    hasEvent: boolean;
    isOpen: boolean;
    dayTimes: DayTimes[];
}

export interface ScheduleEvent {
    eventName: string;
    eventImg: number;
    eventTexts: string[];
}
