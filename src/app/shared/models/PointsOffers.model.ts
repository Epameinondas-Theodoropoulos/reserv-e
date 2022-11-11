export interface PointsOffers {
    points: PointsConfiguration[];
    pointsInfo: PointsConfiguration[];
}

export interface PointsConfiguration {
    storeId?: number;
    text: string;
    value: number;
}