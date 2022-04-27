import { ReservationBarSeats, ReservationSeats } from "./ReservationsSeats.model";
import { BarSeatsInfoDetails } from "./SeatsInfo.model";

export interface TempSeats {
    seats?: ReservationSeats[];
    barSeats?: ReservationBarSeats[];
    tempReserved: boolean;
    storeId: number;
    wishDate: Date;
}
