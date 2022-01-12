export interface FloorPlanInfo {
    floorPlan: string;
    reservedSeatsInfo: ReservedSeatsInfo[];
}

export interface ReservedSeatsInfo {
    id: string,
    isAvailable: boolean;
    image: string;
}