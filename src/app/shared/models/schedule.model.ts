import { Deals } from "./deals.model";
import { MinimumReservation } from "./minimumReservation.model";
import { PartiesLives } from "./parties.model";

export class Schedule {
    constructor(
        public day: number,
        public hours: string,
        public minimumReservation: MinimumReservation,
        //price: number,
        //person: number,
        public deals?: Deals[],
        public parties_lives?: PartiesLives, //
        //eventName: string,
        //hasEvent: boolean 
        //musics: Music -> to exw idi to object
    ){}
}