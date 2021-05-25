import { classificationEnum, StoreTypeIdEnum } from "./enums.model";


export interface ListingReq {
    storeType: StoreTypeIdEnum;
    currentDate: string;
    daysOfWeek: number;
    cityIds?: number[];
    areasIds?: number[];
    subAreasIds?: number[];
    hasDeals?: boolean;
    hasParties?: boolean;
    sortBy?: classificationEnum;
    musicIds?: number[];
    searchText?: string;
}