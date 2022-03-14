import { StoreTypeIdEnum } from "./enums.model";

export interface FeaturedEvents {
    id: number;
    storeType: StoreTypeIdEnum;
    eventName: string;
    eventTexts: string[];
    eventImg: number;
}