import { DayTimes } from "./DayTimes.model";
import { Deals } from "./deals.model";
import { Music } from "./Music.model";

export interface DealStoreSchedule {
    day: number;
    deals: Deals[];
    eventName: string;
    price: number;
    person: number;
    musics: Music[];
    hasEvent: boolean;
    isOpen: boolean;
    dayTimes: DayTimes[];
    maxPeople: number;
}