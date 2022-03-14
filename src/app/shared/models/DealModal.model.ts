import { Address } from "./address.model";
import { Days } from "./Days.model";
import { StoreTypeIdEnum } from "./enums.model";
import { BarSeatsInfo } from "./SeatsInfo.model";

export interface DealModal {
    dealId: number;
    // findDay: Days;
    // findDay: Date;
    name: string;
    address: Address;
    date: Date;
    storeType: StoreTypeIdEnum;
    participationPoints: boolean;
    barDealInfo?: {
        barPlacesEnumArr: string[];
        barSeatsInfo: BarSeatsInfo[];
        // barMaxSeats: number;
    }
    floorPlanEnabled: boolean;
    peopleEnabled: boolean;
}