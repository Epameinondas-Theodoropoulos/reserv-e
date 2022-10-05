import { DayTimes } from "./DayTimes.model";
import { Deals } from "./deals.model";
import { Seats } from "./ListingStore.model";
import { Music } from "./Music.model";
import { BarSeats } from "./ListingStore.model";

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
    specialFloorPlan?: {
        maxSeats: number;
        plan: string;
        seats: Seats;
    }
    specialBarSeats?: BarSeats;
}

export interface ScheduleEvent {
    eventName: string;
    eventImg: string;
    eventText: string;
}
