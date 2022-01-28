import { ReservationSeats } from "./ReservationsSeats.model";
import { BarSeatsInfoDetails } from "./SeatsInfo.model";

export interface TempSeats{
    seats?: ReservationSeats[];
    barSeats?: BarSeatsInfoDetails[];
    tempReserved: boolean;
}
