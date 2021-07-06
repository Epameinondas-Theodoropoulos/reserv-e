export interface ReviewHeader {
    companyid: number  ;
    reservationid: number;
    comment: string;
}

export interface ReviewDetail {
    stars: number;
    type: number
}

export interface Review {
    header: ReviewHeader;
    detail: ReviewDetail[];
}
