import { Address } from "./address.model";
import { StoreTypeIdEnum } from "./enums.model";

export interface FinalReservationInfo {
    wishDate: Date,
    storeName: string,
    storeType: StoreTypeIdEnum,
    address: Address
}