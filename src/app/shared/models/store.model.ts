import { CancelSchedule } from "./cancelSchedule.model";
import { Deals } from "./deals.model";
import { Informations } from "./informations.model";
import { MinimumReservation } from "./minimumReservation.model";
import { Offers } from "./offers.model";
import { Parties } from "./parties.model";
import { Ratings } from "./ratings.model";
import { Schedule } from "./schedule.model";

export interface Store {
    id: number,
    type:string,
    name: string,
    perioxi: string,
    musicType: string[],
    icon: string,
    banner: string,
    apostasi: number,
    ratings?: Ratings[],
    
    parties_lives?: Parties[],
    deals: Deals[],
    offers?: Offers[],
    optionsFilters: string[]
    informations: Informations,
    cancelation: CancelSchedule[]
}