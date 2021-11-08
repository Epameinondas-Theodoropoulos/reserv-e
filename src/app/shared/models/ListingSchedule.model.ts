import { DayTimes } from "./DayTimes.model";
import { Deals } from "./deals.model";
import { Music } from "./Music.model";

export interface ListingSchedule {
    day: number;
    hours?: string;
    deals: Deals[];
    eventName: string;
    price: number;
    person: number;
    musics: Music[];
    hasEvent: boolean;
    isOpen: boolean;
    hoursfrom?: Date;
    hoursto?: Date;
    dayTimes: DayTimes[];
}
