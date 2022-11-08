import { Address } from "./address.model";
import { StoreTypeIdEnum } from "./enums.model";
import { PointsBurned } from "./PointsBurned.interface";
import { ReservationBarSeatsInfo } from "./ReservationBarSeatsInfo.model";
import { ReservationSeatsInfo } from "./ReservationsSeatsInfo.model";

export interface Reservations {
    id: number;
    reservationNumber: string;
    storeType: StoreTypeIdEnum;
    storeName: string;
    address: Address;
    storeId: number;
    storeAttachmentId: string;
    storeBannerId: string;
    fullname: string;
    phone: string;
    couponcode: string;
    pointsBurned: PointsBurned;
    discount: string;
    wishDate: Date;
    bottles: number;
    price: number;
    people: number;
    comment: string;
    dealId: number;
    dealDescription: string;
    cancelled: boolean;
    pointswon: number;
    reservationSeatsInfo: ReservationSeatsInfo;
    reservationBarSeatsInfo: ReservationBarSeatsInfo;
    confirmed: boolean;
    noShow: boolean;
    completed: boolean;
    // storeOpen: boolean;
}