import { classificationEnum, storeTypeIdEnum } from "./enums.model";


export interface ListingReq {
    storeType?: string;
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