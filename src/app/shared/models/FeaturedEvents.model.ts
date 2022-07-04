import { StoreTypeIdEnum } from "./enums.model";

export interface FeaturedEvents {
    id: number;
    storeType: StoreTypeIdEnum;
    eventName: string;
    eventText: string;
    eventImg: string;
}