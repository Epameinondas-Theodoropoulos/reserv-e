import { Address } from "./address.model";
import { StoreTypeIdEnum } from "./enums.model";
import { Time } from "./Time.model";
import {MonthViewDay} from 'calendar-utils';

export class ReservationDetails {
    id: number;
    name: string;
    storeType: StoreTypeIdEnum;
    address: Address;
    reservationDay: MonthViewDay<any>
    people: number;
    price: number;
    bottles?: number;
    time?: Time;
    dealInfo?: {
        id: number;
        description: string;
        eventName: string;
        hasEvent:boolean;
    };
}