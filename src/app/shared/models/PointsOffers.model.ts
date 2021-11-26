export interface PointsOffers {
    points: PointsConfiguration[],
    pointsInfo: PointsConfiguration[]
}

export interface PointsConfiguration {
    companytype: number,
    text: string,
    value: number
}