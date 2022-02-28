import { BarSeatsNameEnum } from "./enums.model";

export interface SeatsInfo {
    id: string;
    name?: string;
    seatInfoDetails: SeatInfoDetails[];
}

export interface SeatInfoDetails {
    infoId: string;
    people: string;
    minPeople: number;
    maxPeople: number;
    minPrice: number;
    seatName?: BarSeatsNameEnum;
}

export interface SelectedSeatsInfo {
    id: string;
    infoId: string;
    people: string;
    minPeople: number;
    maxPeople: number;
    minPrice: number;
    seatName?: BarSeatsNameEnum;
}

export interface BarSeatsInfo {
    id: number;
    name: string;
    barSeatsInfoDetails: BarSeatsInfoDetails[];
}
export interface BarSeatsInfoDetails {
    infoId: string;
    people: string;
    minPeople: number;
    maxPeople: number;
    minPrice: number;
    seatName: BarSeatsNameEnum;
}

export interface BarSelectedSeatsInfo {
    id: number;
    name: string;
    infoId: string;
    people: string;
    minPeople: number;
    maxPeople: number;
    minPrice: number;
    seatName: BarSeatsNameEnum;
}