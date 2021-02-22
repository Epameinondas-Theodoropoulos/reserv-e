import { Location } from "./location.model";
import { Schedule } from "./schedule.model";

export class Informations {
    constructor(
        public id: string,
        public location: Location,
        public weeklySchedule: Schedule[],
        public description: string,
    ){}
}