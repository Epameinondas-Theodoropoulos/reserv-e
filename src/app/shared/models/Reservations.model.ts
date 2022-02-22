import { Address } from "./address.model";
import { StoreTypeIdEnum } from "./enums.model";
import { ReservationBarSeatsInfo } from "./ReservationBarSeatsInfo.model";
import { ReservationSeatsInfo } from "./ReservationsSeatsInfo.model";

export interface Reservations {
    id: number;
    storeType: StoreTypeIdEnum;
    storeName: string;
    address: Address;
    companyId: number;
    companyAttachmentId: number;
    companyBannerId: number;
    fullname: string;
    phone: string;
    couponcode: string;
    pointsburned: number;
    discount: string;
    wishDate: Date;
    bottles: number; //prepei na allaxei kai ssto backend
    price: number;
    people: number;
    comment: string;
    dealId: number;
    dealDescription: string;
    cancelled: boolean;
    pointswon: number;
    reservationSeatsInfo: ReservationSeatsInfo;
    reservationBarSeatsInfo: ReservationBarSeatsInfo;
    storeOpen: boolean;
}