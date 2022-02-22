import { Address } from "./address.model";
import { DetailTypeEnum, StoreTypeIdEnum } from "./enums.model";
import { Reservation } from "./Reservation.model";
import { Reservations } from "./Reservations.model";

export interface ReviewHeader {
    companyid: number ;
    reservationid: number;
    comment: string;
}

export interface ReviewHeaderResp {
    companyid: number ;
    reservationid: number;
    comment: string;
    createdate: Date;
    averageStars: number;
}

export interface ReviewDetail {
    stars: number;
    type: DetailTypeEnum;
}

export interface Review {
    header: ReviewHeader;
    detail: ReviewDetail[];
}

export interface ReviewResp {
    header: ReviewHeaderResp;
    detail: ReviewDetail[];
}

export interface ReviewReservationResp {
    review: ReviewResp;
    reservation: ReviewReservation;
}

export interface ReviewReservationDetailResp {
    review: ReviewResp;
    reservation: Reservations;
}

export interface ReviewReservation {
    id: number;
    storeType: StoreTypeIdEnum;
    storeName: string;
    address: Address;
    companyId: number;
    companyAttachmentId: number;
    companyBannerId: number;
}