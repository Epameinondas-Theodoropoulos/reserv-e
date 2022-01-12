export interface SeatsInfo {
    id: string;
    // people: string;
    // minPeople: number;
    // maxPeople: number;
    // minPrice: number;
    seatInfoDetails: SeatInfoDetails[];
}

export interface SeatInfoDetails {
    infoId: string;
    people: string;
    minPeople: number;
    maxPeople: number;
    minPrice: number;
}

export interface SelectedSeatsInfo {
    id: string;
    infoId: string;
    people: string;
    minPeople: number;
    maxPeople: number;
    minPrice: number;
}