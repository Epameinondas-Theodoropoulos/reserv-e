import { Days } from "./Days.model";
import { StoreTypeIdEnum } from "./enums.model";
import { ListingAddress } from "./ListingAddress.model";
import { BarSeatsInfo } from "./SeatsInfo.model";

export interface DealModal {
    dealId: number;
    findDay: Days;
    name: string;
    address: ListingAddress;
    date: Date;
    storeType: StoreTypeIdEnum;
    participationPoints: boolean;
    barDealInfo?: {
        barPlacesEnumArr: string[];
        barSeatsInfo: BarSeatsInfo[];
        barMaxSeats: number;
    }
}