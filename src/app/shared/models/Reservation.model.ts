import { ReservationSeats } from "./ReservationsSeats.model";

export interface Reservation {
    fullname: string;
    phone: string;
    couponcode: string; //xrisimopoieitai mia fora kai kaigetai ayto mexri na ftasoume sto telos olwn ton sindiasmwn kai na xekinisei pali
    pointsburned: number;
    discount: string;
    companyId: number;
    wishDate: Date;
    bottles: number; //allagi se bottles
    price: number;
    people: number;
    comment: string;
    dealId: number;
    id?: number;
    liveStagesInfo: LiveStagesInfoForm
}

export interface LiveStagesInfoForm {
    reservationSeats: ReservationSeats[];
    studentPass: boolean;
}