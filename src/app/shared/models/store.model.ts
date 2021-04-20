import { Informations } from "./informations.model";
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