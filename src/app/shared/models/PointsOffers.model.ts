export interface PointsOffers {
    // points: PointsConfiguration[];
    pointsInfo: PointsConfiguration[];
}

export interface PointsConfiguration {
    companyId: number;
    text: string;
    value: number;
}