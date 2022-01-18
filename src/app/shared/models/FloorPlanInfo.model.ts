export interface FloorPlanInfo {
    reservedSeatsInfo: ReservedSeatsInfo[];
}

export interface ReservedSeatsInfo {
    id: string,
    isAvailable: boolean;
    image: string;
    userId: number;
}