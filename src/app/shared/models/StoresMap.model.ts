import { Address } from "./address.model";
import { StoreTypeIdEnum } from "./enums.model";

export interface StoresMap {
    id: number;
    name: string;
    attachmentId: string;
    address: Address;
    stars: number;
    starsCount: number;
    storeType: StoreTypeIdEnum;
    info: {
        about: string;
        terms: string;
        phone: string[];
        facebook: string;
        instagram: string;
    }
}