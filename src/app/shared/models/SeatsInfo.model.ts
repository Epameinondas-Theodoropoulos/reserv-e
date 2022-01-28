export interface SeatsInfo {
    id: string;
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

export interface BarSeats {
    maxSeats: number;
    places: Places[];
}
export interface BarSeatsInfoDetails {
    infoId: string;
    people: string;
    minPeople: number;
    maxPeople: number;
    minPrice: number;
    seatName: string;
}
export interface Places {
    id: number;
    name: string;
    barSeatsInfoDetails: BarSeatsInfoDetails[];
}