import { Address } from "./address.model";
import { Schedule } from "./schedule.model";

export class Informations {
    constructor(
        public id: string,
        public address: Address,
        public weeklySchedule: Schedule[],
        public description: string,
    ){}
}