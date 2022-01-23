import { ReservationSeats } from "./ReservationsSeats.model";

export interface TempSeats{
    seats: ReservationSeats[];
    tempReserved: boolean;
}