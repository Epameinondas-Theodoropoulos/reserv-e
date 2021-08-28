import { Address } from "./address.model";
import { StoreTypeIdEnum } from "./enums.model";
import { RakadikaTime } from "./RakadikaTime.model";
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
    rakadikaTime?: RakadikaTime;
    dealInfo?: {
        id: number;
        description: string;
        eventName: string;
        hasEvent:boolean;
    };
}