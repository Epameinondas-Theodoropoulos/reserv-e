import { Injectable } from "@angular/core";
import { throwError, of, Observable, EMPTY, Subject, combineLatest, zip } from "rxjs";
import { take, switchMap, map, catchError, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodesEnum } from "src/app/shared/models/enums.model";
import { Reservations } from "src/app/shared/models/Reservations.model";
import { ReviewResp } from "src/app/shared/models/Review.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { ErrorService } from "src/app/shared/services/error.service";
import * as moment from 'moment';
import { LoadingController } from "@ionic/angular";
import { ExistingReview, ReservationsCancelMock, ReservationsValidMock, TotalNumberOfCancelReservations, TotalNumberOfValidReservations } from "src/app/shared/services/mock-data.service";
import * as _ from 'lodash';
@Injectable()
export class ReservationsService {

    wishDate: Date = new Date();
    private _reservationById = new Subject<Reservations>();
    private _checkExistingReview = new Subject<ReviewResp>();
    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService
    ){}

    get reservationById() {
        return this._reservationById.asObservable();
    }

    get checkExistingReview() {
        return this._checkExistingReview.asObservable();
    }

    get reviewReservation() {
        return combineLatest([
            this.reservationById,
            this.checkExistingReview
        ]);
    }
    
    getReservations(page_number: number, page_limit: number): Observable<{totalReservations: number, reservations: Reservations[]}> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                let R = _.cloneDeep({totalReservations: TotalNumberOfValidReservations, reservations: ReservationsValidMock})

                let start = page_number === 1 ? 0 : ((page_number - 1) * page_limit)
                let RS;
                if (R.reservations.length >= page_number * page_limit) {
                    RS = {totalReservations: TotalNumberOfValidReservations, reservations: R.reservations.slice(start , (page_number * page_limit))} ;
                } else if(R.reservations.length < page_number * page_limit) {
                    RS = {totalReservations: TotalNumberOfValidReservations, reservations: R.reservations.slice(start-1 < 0 ? 0 : start-1 , R.reservations.length-1)} ;
                } else {
                    RS = {totalReservations: 0, reservations: []};
                }

                return of(RS);
                // return this.appHttpClient.get(environment.endpoints.store.reservation); 
            }),
            // map((reservations: any) => {
            //     let mapReservations = [];
            //     reservations.forEach((rsrv, index) => {
            //         const newWishDate = this.getUtcOffset(new Date(rsrv.wishDate))
            //         rsrv.wishDate = newWishDate;
                    
            //         mapReservations.push(rsrv);
            //     });

            //     return mapReservations;
            // }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στις έγκυρες κρατήσεις');
                return of({
                    totalReservations: 0,
                    reservations: []
                });
                // return throwError('');
            })
        )
    }

    getUtcOffset(date: Date): Date {
        return moment(date).add(moment(date).utcOffset(),'minutes').toDate();
    }

    getCanceledReservations(page_number: number, page_limit: number): Observable<{totalReservations: number, reservations: Reservations[]}> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   
                let R = _.cloneDeep({totalReservations: TotalNumberOfCancelReservations, reservations: ReservationsCancelMock})

                let start = page_number === 1 ? 0 : ((page_number - 1) * page_limit)
                let RS;
                if (R.reservations.length >= page_number * page_limit) {
                    RS = {totalReservations: TotalNumberOfCancelReservations, reservations: R.reservations.slice(start , (page_number * page_limit))} ;
                } else if(R.reservations.length < page_number * page_limit) {
                    RS = {totalReservations: TotalNumberOfValidReservations, reservations: R.reservations.slice(start-1 < 0 ? 0 : start-1 , R.reservations.length-1)} ; ;
                } else {
                    RS = {totalReservations: 0, reservations: []};
                }

                return of(RS);
                // return this.appHttpClient.get(environment.endpoints.store.cancelReservation);
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στις ακυρωμένες κρατήσεις');
               
                // return of(null);
                return of({
                    totalReservations: 0,
                    reservations: []
                });
                // return throwError('');
            })
        )
    }

    cancelReservation(reservationId: number): Observable<any> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                return of(true);
                // return this.appHttpClient.delete(environment.endpoints.store.reservation + '/' + reservationId);
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην ακύρωση της κράτησης');
                return EMPTY;
                // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
            })
        )
    }

    /*
    editReservation(reservationId: number) {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                const request = {
                    reservationId: reservationId
                }

                return this.appHttpClient.put(environment.endpoints.store.reservation, request);
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην επεξεργασία της κράτησης');
                return EMPTY;
            })
        )
    }
    */

    checkForExistingReview(reservationId: number): Observable<ReviewResp> {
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

                return of({data: [ExistingReview.find(er => er.header.reservationId === reservationId)]});
                // return this.appHttpClient.post(environment.endpoints.store.reviews, request);
            }),
            // take(1),
            map((review: any) => {
                let mappedReview: ReviewResp;
                
                if(review?.data[0]) {
                    
                    mappedReview = {
                        header: {
                            comment: review.data[0].header.comment,
                            storeId: review.data[0].header.storeId, //review.data[0].header.storeId,
                            createdate: this.getUtcOffset(new Date(review.data[0].header.createdate)),
                            reservationId: review.data[0].header.reservationId,
                            averageStars: review.data[0].header.averageStars, //review.data[0].header.stars
                            firstName: review.data[0].header.firstName
                        },
                        detail: review.data[0].detail
                    }
                }
                
                return mappedReview;
            }),
            tap((review: ReviewResp) => {
                this._checkExistingReview.next(review);
            }),
            catchError(err => {
                this.errorService.presentFailedAlert('Οουπς', ' Πρόβλημα στην εμφάνιση της κριτική σας');
                return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
                // return of(null);
            })
        )
    }

    fetchReservationById(reservationId: number): Observable<Reservations> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                
                const MockReservations = ReservationsValidMock.concat(ReservationsCancelMock);
                return of(MockReservations.find(r => r.id === reservationId))
                // return this.appHttpClient.get(environment.endpoints.store.reservation + '/' + reservationId); //id = 63 pou paizei
            }),
            // take(1),
            map((reservationInfo: Reservations) => {
                let reservation: Reservations;

                if(reservationInfo) {
                    reservation = {
                        address: reservationInfo.address,
                        comment: reservationInfo.comment,
                        storeAttachmentId: reservationInfo.storeAttachmentId,
                        storeBannerId: reservationInfo.storeBannerId,
                        storeId: reservationInfo.storeId,
                        couponcode: reservationInfo.couponcode,
                        discount: reservationInfo.discount,
                        fullname: reservationInfo.fullname,
                        id: reservationInfo.id,
                        people: reservationInfo.people,
                        phone: reservationInfo.phone,
                        pointsBurned: reservationInfo.pointsBurned,
                        price: reservationInfo.price,
                        bottles: reservationInfo.bottles,
                        storeName: reservationInfo.storeName,
                        storeType: reservationInfo.storeType,
                        wishDate: reservationInfo.wishDate,
                        cancelled: reservationInfo.cancelled,
                        dealId: reservationInfo.dealId,
                        dealDescription: reservationInfo.dealDescription,
                        pointswon: reservationInfo.pointswon,
                        reservationSeatsInfo: reservationInfo.reservationSeatsInfo,
                        reservationBarSeatsInfo: reservationInfo.reservationBarSeatsInfo,
                        confirmed: reservationInfo.confirmed,
                        noShow: reservationInfo.noShow,
                        reservationNumber: reservationInfo.reservationNumber,
                        completed: reservationInfo.completed
                        // storeOpen: reservationInfo.storeOpen
                    };
                } else {
                    throw new Error(ErrorCodesEnum.NOT_FOUND);
                }
                return reservation;
            }),
            tap((reservation: Reservations) => {
                this._reservationById.next(reservation);
            }),
            catchError(err => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα με την εύρεση της κράτησης', '/reservations-tab/reservation');
                return of(null);
            })
        )
    }
}