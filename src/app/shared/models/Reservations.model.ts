import { Address } from "./address.model";
import { StoreTypeIdEnum } from "./enums.model";
import { RakadikaTime } from "./RakadikaTime.model";
import {MonthViewDay} from 'calendar-utils';

export class Reservations {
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
    quantity: number;
    price: number;
    people: number;
    comment: string;
    dealId: number;
    cancelled: boolean;
    // dayNumber: number //--> Sunday = 0, etc
    
}