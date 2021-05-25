import { StoreTypeIdEnum } from "./enums.model";

export interface ListingStores {
    id: number;
    name: string;
    city: string;
    stars: number;
    starsCount: number;
    hasParties: boolean;
    hasDeals: boolean;
    attachmentId: number;
    minimumReservationPrice: number;
    minimumReservationPersons: number;
    storeType: StoreTypeIdEnum;
    isOpen: boolean;
}