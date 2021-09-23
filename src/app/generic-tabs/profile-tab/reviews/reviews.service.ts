import { Injectable } from "@angular/core";
import { EMPTY, forkJoin, Observable, Subject, throwError } from "rxjs";
import { catchError, concatMap, map, mergeMap, switchMap, take, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodes } from "src/app/shared/models/enums.model";
import { Review, ReviewReservationResp, ReviewResp } from "src/app/shared/models/Review.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { ErrorService } from "src/app/shared/services/error.service";
import { environment } from "src/environments/environment";
import * as moment from 'moment';
import { Reservations } from "src/app/shared/models/Reservations.model";

@Injectable()
export class ReviewsService {

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService
    ){}

    private _userReviewsReservarionsArray = new Subject<ReviewReservationResp[]>();

    get userReviewsReservarionsArray() {
        return this._userReviewsReservarionsArray.asObservable();
    }

    fetchUserReviews(): Observable<ReviewResp[]> {

        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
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
                            "value": userId
                        }
                    ]
                }
                
                return this.appHttpClient.post(environment.endpoints.store.existingReview, request)
                .pipe(
                    map((reviews: any) => {
                        let mappedReviews: ReviewResp[] = [];
                        reviews.data.forEach(review => {
                            let mappedReview: ReviewResp = {
                                header: {
                                    comment: review.header.comment,
                                    companyid: review.header.companyid,
                                    createdate: this.getUtcOffset(new Date(review.header.createdate)),
                                    reservationid: review.header.reservationid
                                },
                                detail: review.detail
                            }
                            mappedReviews.push(mappedReview);
                        });
                        return mappedReviews;
                    }),
                    switchMap((reviews: ReviewResp[]) => {

                        return forkJoin(reviews.map(review => this.appHttpClient.get(environment.endpoints.store.reservation + '/' + review.header.reservationid)))
                        .pipe(
                            map((reservations: any) => {

                                let reviewsReservarionsArray: ReviewReservationResp[] = [];
                                reviews.forEach(review => {
                                    const reservation = reservations.find(reservation => reservation?.id === review.header.reservationid);
                                    let mappedReservation: Reservations;
                                    if(reservation) {
                                        mappedReservation = {
                                            address: reservation.address,
                                            comment: reservation.comment,
                                            companyAttachmentId: reservation.companyAttachmentId,
                                            companyBannerId: reservation.companyBannerId,
                                            companyId: reservation.companyId,
                                            couponcode: reservation.couponcode, 
                                            discount: reservation.discount,
                                            fullname: reservation.fullname,
                                            id: reservation.id,
                                            people: reservation.people,
                                            phone: reservation.phone,
                                            pointsburned: reservation.pointsburned,
                                            price: reservation.price,
                                            quantity: reservation.quantity,
                                            storeName: reservation.storeName,
                                            storeType: reservation.storeType,
                                            wishDate: reservation.wishDate
                                        };
                                    }

                                    reviewsReservarionsArray.push({
                                        review: review,
                                        reservation: mappedReservation
                                    })
                                })
                                return reviewsReservarionsArray;
                            })
                        )
                    } )
                )
            }),
            tap((reviewsReservarionsArray: any) => {
                debugger;
                this._userReviewsReservarionsArray.next(reviewsReservarionsArray);
            }),
            catchError(err => {
                this.errorService.presentFailedAlert('Fetch reservation Error', err);
                return EMPTY;
            })
        )
    }

    getUtcOffset(date: Date): Date {
        return moment(date).add(moment(date).utcOffset(),'minutes').toDate();
    }
}