import { storeTypeIdEnum } from "./enums.model";

export interface listingStores {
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
    storeType: storeTypeIdEnum;
    isOpen: boolean;
}