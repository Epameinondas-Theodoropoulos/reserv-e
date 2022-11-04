import { Address } from "./address.model";
import { StoreTypeIdEnum } from "./enums.model";
import {MonthViewDay} from 'calendar-utils';
import { DayTimes } from "./DayTimes.model";
import { BarSeatsInfo, BarSeatsInfoDetails, BarSelectedSeatsInfo, SelectedSeatsInfo } from "./SeatsInfo.model";

export class ReservationDetails {
    id: number;
    name: string;
    storeType: StoreTypeIdEnum;
    address: Address;
    reservationDay: MonthViewDay<any>
    people: number;
    price: number;
    beverageNum?: number;
    beverageType?: string;
    time: DayTimes;
    dealInfo: {
        id: number;
        description: string;
        // eventName: string;
        hasEvent:boolean;
        dealQuantity?: number;
    };
    floorPlanEnabled: boolean;
    peopleEnabled: boolean;
    liveStagesInfo: LiveStagesInfo;
    participationPoints: boolean;
    barSelectedSeats: BarSeatsInfo[]; 
}

export interface LiveStagesInfo {
    segment?: string;
    studentPass: boolean;
    selectedSeats: SelectedSeatsInfo[];
}