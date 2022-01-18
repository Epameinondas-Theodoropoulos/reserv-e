import { SelectedSeatsInfo } from "./SeatsInfo.model";

export interface ReservationSeatsInfo {
    selectedSeatsInfo: SelectedSeatsInfo[];
    studentPass: boolean;
}