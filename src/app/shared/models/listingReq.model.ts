import { ClassificationEnum, StoreTypeIdEnum } from "./enums.model";


export interface ListingReq {
    storeType: StoreTypeIdEnum;
    currentDate: string;
    // daysOfWeek: number;
    cityId?: number;
    // areasIds?: number[];
    // subAreasIds?: number[];
    hasDeals?: boolean;
    hasParties?: boolean;
    sortBy?: ClassificationEnum;
    musicIds?: number[];
    searchText?: string;
}