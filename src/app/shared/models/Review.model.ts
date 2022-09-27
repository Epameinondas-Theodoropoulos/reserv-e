import { Address } from "./address.model";
import { DetailTypeEnum, StoreTypeIdEnum } from "./enums.model";
import { Reservations } from "./Reservations.model";

export interface ReviewHeader {
    storeId: number ;
    reservationId: number;
    comment: string;
}

export interface ReviewGeneralInformation {
    storeId: number ;
    reservationId: number;
    comment: string;
    createdate: Date;
    averageStars: number;
    firstName: string;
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
    header: ReviewGeneralInformation;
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
    storeId: number;
    storeAttachmentId: string;
    storeBannerId: string;
}