import { Days } from "../services/stores.service";
import { ListingAddress } from "./ListingAddress.model";

export interface DealInfo {
    id: number,
    description: string,
    price: number,
    maxPeople: number,
    eventName: string,
    hasEvent: boolean,
    findDay: Days,
    storeName: string,
    address: ListingAddress,
    date: Date,
    quantity: number
  }