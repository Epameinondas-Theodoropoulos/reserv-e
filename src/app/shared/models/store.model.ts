import { CancelSchedule } from "./cancelSchedule.model";
import { Deals } from "./deals.model";
import { Informations } from "./informations.model";
import { MinimumReservation } from "./minimumReservation.model";
import { Offers } from "./offers.model";
import { Parties } from "./parties.model";
import { Ratings } from "./ratings.model";
import { Schedule } from "./schedule.model";

export class Store {
    constructor(
    public id: number,
    public type:string,
    public name: string,
    public weeklySchedule: Schedule[],
    public musicType: string[],
    public icon: string,
    public banner: string,
    public apostasi: number,
    public optionsFilters: string[],
    public informations: Informations,
    public ratings?: Ratings[],
    ){}
}