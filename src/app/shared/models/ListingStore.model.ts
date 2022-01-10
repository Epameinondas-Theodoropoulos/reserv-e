import { StoreTypeIdEnum } from "./enums.model";
import { LastReservation } from "./LastReservation.model";
import { ListingAddress } from "./ListingAddress.model";
import { ListingSchedule } from "./ListingSchedule.model";
import { ReviewDetail } from "./Review.model";
import { SeatsInfo } from "./SeatsInfo.model";

export interface ListingStore {
    id: number;
    name: string;
    stars: number;
    starsCount: number;
    attachmentId: number;
    storeType: StoreTypeIdEnum;
    bannerId: number;
    isFavourite: boolean;
    lastReservations: LastReservation[];
    weeklySchedule: ListingSchedule[];
    address: ListingAddress;
    participationPoints?: boolean;
    reviewsDetail: ReviewDetail[];
    storeOpen: boolean;
    maxPeople: number;
    floorPlan: {
        // seatss: number;
        enabled: boolean;
        plan: string;
        seats?: Seats
    };
}
export interface Seats {
    seatsNumber: number;
    seatsInfo: SeatsInfo[]
}