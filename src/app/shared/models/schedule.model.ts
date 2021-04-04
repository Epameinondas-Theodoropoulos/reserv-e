import { MinimumReservation } from "./minimumReservation.model";

export class Schedule {
    constructor(
        public day: string,
        public hours: string,
        public minimumReservation: MinimumReservation,
    ){}
}