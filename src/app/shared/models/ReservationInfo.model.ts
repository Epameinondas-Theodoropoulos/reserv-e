import { ReservationBarSeatsInfo } from "./ReservationBarSeatsInfo.model";
import { ReservationSeatsInfo } from "./ReservationsSeatsInfo.model";

export interface ReservationInfo {
    reservationDealId: number;
    currentReservedDay: Date;
    currentReservedPeople: number;
    currentReservedBottles: number;
    currentReservedSeatsInfo: ReservationSeatsInfo; 
    currentReservedBarSeatsInfo: ReservationBarSeatsInfo;
    discount: string;
}