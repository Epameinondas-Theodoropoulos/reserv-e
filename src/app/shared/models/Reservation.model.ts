import { IonIntlTelInputModel } from "ion-intl-tel-input";
import { ReservationBarSeats, ReservationSeats } from "./ReservationsSeats.model";
import { BarSeatsInfoDetails } from "./SeatsInfo.model";

export interface Reservation {
    fullname: string;
    phone: IonIntlTelInputModel;
    couponcode: string; //xrisimopoieitai mia fora kai kaigetai ayto mexri na ftasoume sto telos olwn ton sindiasmwn kai na xekinisei pali
    pointsburned: number;
    discount: string;
    storeId: number;
    wishDate: Date;
    bottles: number;
    price: number;
    people: number;
    comment: string;
    dealId: number;
    id: number;
    liveStagesInfo: LiveStagesInfoForm;
    barSelectedSeats: BarSeatsInfoDetails[];
    notReal: boolean;
}

export interface LiveStagesInfoForm {
    reservationSeats: ReservationSeats[];
    studentPass: boolean;
}

export interface BarsInfoForm {
    barReservationSeats: ReservationBarSeats[];
}