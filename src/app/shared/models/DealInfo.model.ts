import { Address } from "./address.model";
import { Days } from "./Days.model";

export interface DealInfo {
    id: number;
    description: string;
    price: number;
    maxPeople: number;
    // eventName: string;
    hasEvent: boolean;
    // findDay: Days;
    // findDay: Date;
    storeName: string;
    address: Address;
    date: Date;
    beverageNum: number;
    beverageType: number;
  }