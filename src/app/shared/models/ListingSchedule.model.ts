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
    hoursfrom?: Date; //den mas endiafroun ta ms
    hoursto?: Date;
    dayTimes: DayTimes[];
}

/*
dayofweek: 6          --> το ονομα πρεπει να ειναι day
eventname: ""         --> το name πρεπει να ξεκιναει με κεφαλαιο
hasevent: false       --> Το ιδιο και εδω στο event
hoursfrom: "00:00:00" --> εξηγηση
hoursto: "00:00:00"   --> εξηγηση
id: 7
isopen: false         --> το open πρεπει να ξεκιναει με κεφαλαιο
musics: []            
offers: []              
person: 0
price: 0
*/