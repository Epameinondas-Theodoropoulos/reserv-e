import { Address } from "./address.model";
import { StoreTypeIdEnum } from "./enums.model";
import { LastReservation } from "./LastReservation.model";
import { ListingSchedule } from "./ListingSchedule.model";
import { ReviewDetail } from "./Review.model";
import { BarSeatsInfo, SeatsInfo } from "./SeatsInfo.model";

export interface ListingStore {
    id: number;
    name: string;
    stars: number;
    starsCount: number;
    attachmentId: string;
    storeType: StoreTypeIdEnum;
    bannerId: string;
    weeklySchedule: ListingSchedule[];
    address: Address;
    participationPoints: boolean;
    reviewsDetail: ReviewDetail[];
    storeOpen: boolean;
    maxPeople: number;
    floorPlanEnabled: boolean;
    peopleEnabled: boolean;
    floorPlan: { // To geniko floorPlan pou tha exei gia to evomadiaio programma
        maxSeats: number;
        plan: string;
        seats: Seats;
    },
    barSeats?: BarSeats;
    info: {
        about: string;
        terms: string;
        phone: string[];
        facebook: string;
        instagram: string;
    }
}
export interface Seats {
    seatsNumber: number;
    seatsInfo: SeatsInfo[];
}
export interface BarSeats {
    maxSeats: number;
    barSeatsInfo: BarSeatsInfo[];
}