import { LastReservation } from "./LastReservation.model";
import { ListingAddress } from "./ListingAddress.model";
import { ListingSchedule } from "./ListingSchedule.model";

export interface ListingStore {
    id: number;
    name: string;
    stars: number;
    starsCount: number;
    attachmentId: number;
    storeType: number;
    bannerId: number;
    isFavourite: boolean;
    lastReservations: LastReservation[];
    weeklySchedule: ListingSchedule[];
    address: ListingAddress;
    participationPoints?: boolean;
}


/*
address: 
attachmentId: 1
bannerId: 0
city: "Ilion"                 --> δεν υπαρχει πρεπει να φυγει
id: 1
isFavourite: false
lastReservations: null
maxpeoplereservation: 20      --> δεν υπαρχει πρεπει να φυγει
name: "Mylos"
stars: 0
starsCount: 0
storeType: 1
weeklySchedule: 
*/