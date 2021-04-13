import { Deals } from "./deals.model";
import { MinimumReservation } from "./minimumReservation.model";
import { Parties } from "./parties.model";

export class Schedule {
    constructor(
        public day: string,
        public hours: string,
        public minimumReservation: MinimumReservation,
        public deals?: Deals[],
        public parties_lives?: Parties,
    ){}
}