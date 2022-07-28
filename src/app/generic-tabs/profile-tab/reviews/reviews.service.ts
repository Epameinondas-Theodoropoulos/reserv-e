import { Injectable } from "@angular/core";
import { EMPTY, forkJoin, Observable, of, Subject, throwError } from "rxjs";
import { catchError, concatMap, map, mergeMap, switchMap, take, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodesEnum } from "src/app/shared/models/enums.model";
import { Review, ReviewReservationDetailResp, ReviewReservationResp, ReviewResp } from "src/app/shared/models/Review.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { ErrorService } from "src/app/shared/services/error.service";
import { environment } from "src/environments/environment";
import * as moment from 'moment';
import { Reservations } from "src/app/shared/models/Reservations.model";
import { ReservationsValidMock, UserReviewReservationArray, USER_REVIEWS } from "src/app/shared/services/mock-data.service";

@Injectable()
export class ReviewsService {

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService
    ){}

    private _userReviewsReservarionsArray = new Subject<ReviewReservationResp[]>();
    private _userReviewReservarion = new Subject<ReviewReservationResp>();

    get userReviewsReservarionsArray() {
        return this._userReviewsReservarionsArray.asObservable();
    }

    fetchUserReviews(): Observable<ReviewReservationResp[]> {

        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                const request = {
                    "sortField": "",
                    "sortOrder": "",
                    "totalRows": "0",
                    "totalPages": "0",
                    "requestedPage": "0",
                    "pageIndex": "0",
                    "pageSize": "0",
                    "filter": [
                        {
                            "key": "userid",
                            "mark": "=",
                            "value": userId.toString()
                        }
                    ]
                }
                return of(USER_REVIEWS)
                // return this.appHttpClient.post(environment.endpoints.store.reviews, request)
                .pipe(
                    map((reviews: ReviewResp[]) => {
                        let mappedReviews: ReviewResp[] = [];
                        reviews.forEach(review => {
                            let mappedReview: ReviewResp = {
                                header: {
                                    comment: review.header.comment,
                                    storeId: review.header.storeId,
                                    createdate: this.getUtcOffset(new Date(review.header.createdate)),
                                    reservationId: review.header.reservationId,
                                    averageStars: review.header.averageStars,
                                    firstName: review.header.firstName
                                },
                                detail: review.detail
                            }
                            mappedReviews.push(mappedReview);
                        });
                        return mappedReviews;
                    }),
                    switchMap((reviews: ReviewResp[]) => {
                        let reviewsReservarionsArray: ReviewReservationResp[] = [];
                        return of(UserReviewReservationArray);
                        // if(reviews.length > 0) {
                        //     return forkJoin(reviews.map(review => this.appHttpClient.get(environment.endpoints.store.reservation + '/' + review.header.reservationid)))
                        //     .pipe(
                        //         map((reservations: any) => {
                        //             reviews.forEach(review => {
                        //                 const reservation = reservations.find(reservation => reservation?.id === review.header.reservationid);
                        //                 let mappedReservation: Reservations;
                        //                 if(reservation) {
                        //                     mappedReservation = {
                        //                         address: reservation.address,
                        //                         comment: reservation.comment,
                        //                         storeAttachmentId: reservation.storeAttachmentId,
                        //                         storeBannerId: reservation.storeBannerId,
                        //                         storeId: reservation.storeId,
                        //                         couponcode: reservation.couponcode, 
                        //                         discount: reservation.discount,
                        //                         fullname: reservation.fullname,
                        //                         id: reservation.id,
                        //                         people: reservation.people,
                        //                         phone: reservation.phone,
                        //                         pointsburned: reservation.pointsburned,
                        //                         price: reservation.price,
                        //                         quantity: reservation.quantity,
                        //                         storeName: reservation.storeName,
                        //                         storeType: reservation.storeType,
                        //                         wishDate: reservation.wishDate,
                        //                         cancelled: reservation.cancelled,
                        //                         dealId: reservation.dealId,
                        //                         pointswon: 250
                        //                     };
                        //                 }
    
                        //                 reviewsReservarionsArray.push({
                        //                     review: review,
                        //                     reservation: mappedReservation
                        //                 })
                        //             })
                        //             return reviewsReservarionsArray;
                        //         })
                        //     )
                        // } else {
                        //     return of(reviewsReservarionsArray);
                        // }
                    })
                )
            }),
            tap((reviewsReservarionsArray: ReviewReservationResp[]) => {
                this._userReviewsReservarionsArray.next(reviewsReservarionsArray);
            }),
            catchError(err => {
                this.errorService.presentFailedAlert('Οουπς...', 'Πρόβλημα στην εύρεση της αξιολόγηση σας', 'profile-tab/reviews');
                return of(null);
            })
        )
    }

    fetchUserReviewResrvationById(reservationId: number): Observable<ReviewReservationDetailResp> {

        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                const request = {
                    "sortField": "",
                    "sortOrder": "",
                    "totalRows": "0",
                    "totalPages": "0",
                    "requestedPage": "0",
                    "pageIndex": "0",
                    "pageSize": "0",
                    "filter": [
                        {
                            "key": "reservationId",
                            "mark": "=",
                            "value": reservationId.toString()
                        }
                    ]
                }

                return of({data: [USER_REVIEWS.find(u => u.header.reservationId === reservationId)]})
                // return this.appHttpClient.post(environment.endpoints.store.reviews, request)
                .pipe(
                    map((review: any) => {
                        let mappedReview: ReviewResp;
                        if(review.data[0]) {
                            mappedReview = {
                                header: {
                                    comment: review.data[0].header.comment,
                                    storeId: review.data[0].header.storeId,
                                    createdate: this.getUtcOffset(new Date(review.data[0].header.createdate)),
                                    reservationId: review.data[0].header.reservationId,
                                    averageStars: review.data[0].header.averageStars,
                                    firstName: review.data[0].header.firstName
                                },
                                detail: review.data[0].detail
                            }
                        }
        
                        return mappedReview;
                    }),
                    switchMap((review: ReviewResp) => {
                        if(!review) {
                            return throwError(ErrorCodesEnum.NOT_FOUND);
                        }
                        return of(ReservationsValidMock.find(r => r.id === reservationId))
                        // return this.appHttpClient.get(environment.endpoints.store.Reservation + '/' + reservationId)
                        .pipe(
                            map((reservation: any) => {
                                let reviewReservarion: ReviewReservationDetailResp;
                                let mappedReservation: Reservations;

                                if(reservation) {
                                    mappedReservation = {
                                        address: reservation.address,
                                        comment: reservation.comment,
                                        storeAttachmentId: reservation.storeAttachmentId,
                                        storeBannerId: reservation.storeBannerId,
                                        storeId: reservation.storeId,
                                        couponcode: reservation.couponcode, 
                                        discount: reservation.discount,
                                        fullname: reservation.fullname,
                                        id: reservation.id,
                                        people: reservation.people,
                                        phone: reservation.phone,
                                        pointsburned: reservation.pointsburned,
                                        price: reservation.price,
                                        bottles: reservation.bottles,
                                        storeName: reservation.storeName,
                                        storeType: reservation.storeType,
                                        wishDate: reservation.wishDate,
                                        dealId: reservation.dealId,
                                        dealDescription: reservation.dealDescription,
                                        cancelled: reservation.cancelled,
                                        pointswon: reservation.pointswon, 
                                        reservationSeatsInfo: reservation.reservationSeatsInfo,
                                        reservationBarSeatsInfo: reservation.reservationBarSeatsInfo,
                                        confirmed: reservation.confirmed,
                                        reservationNumber: reservation.reservationNumber,
                                        noShow: reservation.noShow
                                        // storeOpen: reservation.storeOpen
                                    };
                                } else {
                                    throw new Error(ErrorCodesEnum.NOT_FOUND);
                                }
                                return reviewReservarion = {
                                    review: review,
                                    reservation: mappedReservation
                                };
                            })
                        )
                    })
                )
            }),
            catchError(err => {
                this.errorService.presentFailedAlert('Οουπς...', 'Πρόβλημα στην εύρεση της αξιολόγηση σας', 'profile-tab/reviews/review-detail');
                return of(null);
            })
        )
    }

    // fetchReservationById(reservationId: number) {
        
    //     return this.authService.userId
    //     .pipe(
    //         take(1),
    //         switchMap((userId: number) => {
                
    //             if(!userId) {
    //                 return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
    //             }   

    //             return this.appHttpClient.get(environment.endpoints.store.reservation + '/' + reservationId); //id = 63 pou paizei
    //         }),
    //         map((reservationInfo: Reservations) => {
    //             console.log(reservationInfo)
    //             let reservation: Reservations = {
    //                 address: reservationInfo.address,
    //                 comment: reservationInfo.comment,
    //                 storeAttachmentId: reservationInfo.storeAttachmentId,
    //                 storeBannerId: reservationInfo.storeBannerId,
    //                 storeId: reservationInfo.storeId,
    //                 couponcode: reservationInfo.couponcode,
    //                 discount: reservationInfo.discount,
    //                 fullname: reservationInfo.fullname,
    //                 id: reservationInfo.id,
    //                 people: reservationInfo.people,
    //                 phone: reservationInfo.phone,
    //                 pointsburned: reservationInfo.pointsburned,
    //                 price: reservationInfo.price,
    //                 bottles: reservationInfo.bottles,
    //                 storeName: reservationInfo.storeName,
    //                 storeType: reservationInfo.storeType,
    //                 wishDate: reservationInfo.wishDate,
    //                 cancelled: reservationInfo.cancelled,
    //                 dealId: reservationInfo.dealId,
    //                 dealDescription: reservationInfo.dealDescription,
    //                 pointswon: reservationInfo.pointswon,
    //                 reservationSeatsInfo: reservationInfo.reservationSeatsInfo,
    //                 reservationBarSeatsInfo: reservationInfo.reservationBarSeatsInfo,
    //                 storeOpen: reservationInfo.storeOpen
    //             };

    //             return reservation;
    //         }),
    //         catchError(err => {
    //             this.errorService.presentFailedAlert('Fetch reservation Error', err);
    //             return EMPTY;
    //         })
    //     )
    // }

    getUtcOffset(date: Date): Date {
        return moment(date).add(moment(date).utcOffset(),'minutes').toDate();
    }
}