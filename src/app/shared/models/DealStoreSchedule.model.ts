import { DayTimes } from "./DayTimes.model";
import { Deals } from "./deals.model";
import { ScheduleEvent } from "./ListingSchedule.model";
import { Music } from "./Music.model";
import { BarSeatsInfo } from "./SeatsInfo.model";

export interface DealStoreSchedule {
    // day: number;
    day: Date;
    deals: Deals[];
    event: ScheduleEvent;
    price: number;
    person: number;
    musics: Music[];
    hasEvent: boolean;
    isOpen: boolean;
    dayTimes: DayTimes[];
    maxPeople: number;
    barPlacesEnumArr?: string[];
    barSeatsInfo?: BarSeatsInfo[];
}