import { Days } from "../services/stores.service";
import { StoreTypeIdEnum } from "./enums.model";
import { ListingAddress } from "./ListingAddress.model";

export interface DealModal {
    dealId: number;
    findDay: Days;
    name: string;
    address: ListingAddress;
    date: Date;
    storeType: StoreTypeIdEnum;
    participationPoints: boolean;
}