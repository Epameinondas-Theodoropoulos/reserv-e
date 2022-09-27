export interface PointsOffers {
    points: PointsConfiguration[];
    pointsInfo: PointsConfiguration[];
}

export interface PointsConfiguration {
    storeType?: number;
    text: string;
    value: number;
}