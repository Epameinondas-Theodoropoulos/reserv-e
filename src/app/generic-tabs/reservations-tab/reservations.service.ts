import { HttpResponse, HttpEvent } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { throwError, of, Observable, EMPTY, Subject, empty, forkJoin, combineLatest, zip } from "rxjs";
import { take, switchMap, delay, map, catchError, tap, mergeMap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodes } from "src/app/shared/models/enums.model";
import { Reservation } from "src/app/shared/models/Reservation.model";
import { Reservations } from "src/app/shared/models/Reservations.model";
import { Review, ReviewResp } from "src/app/shared/models/Review.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { ErrorService } from "src/app/shared/services/error.service";
import { environment } from "src/environments/environment";
import * as moment from 'moment';
import { LoadingController } from "@ionic/angular";

@Injectable()
export class ReservationsService {

    wishDate: Date = new Date();
    private _reservationById = new Subject<Reservations>();
    private _checkExistingReview = new Subject<ReviewResp>();
    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService
    ){
        this.d1.setHours(23,30)
    }

    d1 = new Date('2021-06-28')

    // reservationsMock: Reservations[] = [
    //     {
    //         id: 1,
    //         address: {
    //             address: 'Κώστα Βάρναλη 67',
    //             city: 'Πετρούπολη',
    //             postalCode: '13123'
    //         },
    //         comment: '',
    //         companyId: 1,
    //         couponcode: '',
    //         discount: '',
    //         fullname: 'Epameinondas Theodoropoulos',
    //         people: 8,
    //         phone: '6934534567',
    //         pointsburned: 0,
    //         price: 140,
    //         quantity: 2,
    //         storeName: 'Mylos-1',
    //         storeType: 1,
    //         wishDate: this.d1,
    //         companyAttachmentId: 1,
    //         companyBannerId: 1
            
    //     },
    //     {
    //         id: 2,
    //         address: {
    //             address: 'Κώστα Βάρναλη 67',
    //             city: 'Πετρούπολη',
    //             postalCode: '13123'
    //         },
    //         comment: '',
    //         companyId: 1,
    //         couponcode: '',
    //         discount: '',
    //         fullname: 'Epameinondas Theodoropoulos',
    //         people: 10,
    //         phone: '6934534567',
    //         pointsburned: 0,
    //         price: 140,
    //         quantity: 2,
    //         storeName: 'Mylos-2',
    //         storeType: 1,
    //         wishDate: new Date('2021-06-21'),
    //         companyAttachmentId: 1,
    //         companyBannerId: 1
    //     },
    //     {
    //         id: 3,
    //         address: {
    //             address: 'Αδελφών Πιερράκου 50',
    //             city: 'Ζωγράφου',
    //             postalCode: '157 71'
    //         },
    //         comment: '',
    //         companyId: 5,
    //         couponcode: '',
    //         discount: '10',
    //         fullname: 'Επαμεινώνδας Θεοδωρόπουλος',
    //         people: 8,
    //         phone: '6934534567',
    //         pointsburned: 0,
    //         price: 80,
    //         quantity: 0,
    //         storeName: 'Ηλύσια Πεδία',
    //         storeType: 2,
    //         wishDate: new Date('2021-06-20T19:30:00'),
    //         companyAttachmentId: 9,
    //         companyBannerId: 10
            
    //     },
    //     {
    //         id: 4,
    //         address: {
    //             address: 'Κώστα Βάρναλη 67',
    //             city: 'Πετρούπολη',
    //             postalCode: '13123'
    //         },
    //         comment: '',
    //         companyId: 4,
    //         couponcode: '',
    //         discount: '',
    //         fullname: 'Epameinondas Theodoropoulos',
    //         people: 10,
    //         phone: '6934534567',
    //         pointsburned: 0,
    //         price: 240,
    //         quantity: 2,
    //         storeName: 'Mpouzoukia-4',
    //         storeType: 3,
    //         wishDate: new Date('2021-06-20'),
    //         companyAttachmentId: 1,
    //         companyBannerId: 1
    //     },
    // ]

    // reservationsCancelMock: Reservations[] = [
    //     {
    //         id: 1,
    //         address: {
    //             address: 'Κώστα Βάρναλη 67',
    //             city: 'Πετρούπολη',
    //             postalCode: '13123'
    //         },
    //         comment: '',
    //         companyId: 1,
    //         couponcode: '',
    //         discount: '',
    //         fullname: 'Epameinondas Theodoropoulos',
    //         people: 8,
    //         phone: '6934534567',
    //         pointsburned: 0,
    //         price: 140,
    //         quantity: 2,
    //         storeName: 'Mylos-1 - Canceled',
    //         storeType: 1,
    //         wishDate: new Date('2021-06-28T23:30:00'),
    //         companyAttachmentId: 1,
    //         companyBannerId: 1
            
    //     },
    //     {
    //         id: 2,
    //         address: {
    //             address: 'Κώστα Βάρναλη 67',
    //             city: 'Πετρούπολη',
    //             postalCode: '13123'
    //         },
    //         comment: '',
    //         companyId: 1,
    //         couponcode: '',
    //         discount: '',
    //         fullname: 'Epameinondas Theodoropoulos',
    //         people: 10,
    //         phone: '6934534567',
    //         pointsburned: 0,
    //         price: 140,
    //         quantity: 2,
    //         storeName: 'Mylos-2 - Canceled',
    //         storeType: 1,
    //         wishDate: new Date('2021-06-21'),
    //         companyAttachmentId: 1,
    //         companyBannerId: 1
    //     },
    //     {
    //         id: 3,
    //         address: {
    //             address: 'Αδελφών Πιερράκου 50',
    //             city: 'Ζωγράφου',
    //             postalCode: '157 71'
    //         },
    //         comment: '',
    //         companyId: 5,
    //         couponcode: '',
    //         discount: '10',
    //         fullname: 'Επαμεινώνδας Θεοδωρόπουλος',
    //         people: 8,
    //         phone: '6934534567',
    //         pointsburned: 0,
    //         price: 80,
    //         quantity: 0,
    //         storeName: 'Ηλύσια Πεδία - Canceled',
    //         storeType: 2,
    //         wishDate: new Date('2021-06-20T19:30:00'),
    //         companyAttachmentId: 9,
    //         companyBannerId: 10
            
    //     },
    //     {
    //         id: 4,
    //         address: {
    //             address: 'Κώστα Βάρναλη 67',
    //             city: 'Πετρούπολη',
    //             postalCode: '13123'
    //         },
    //         comment: '',
    //         companyId: 4,
    //         couponcode: '',
    //         discount: '',
    //         fullname: 'Epameinondas Theodoropoulos',
    //         people: 10,
    //         phone: '6934534567',
    //         pointsburned: 0,
    //         price: 240,
    //         quantity: 2,
    //         storeName: 'Mpouzoukia-4 - Canceled',
    //         storeType: 3,
    //         wishDate: new Date('2021-06-20'),
    //         companyAttachmentId: 1,
    //         companyBannerId: 1
    //     },
    // ]

    get reservationById() {
        return this._reservationById.asObservable();
    }

    get checkExistingReview() {
        return this._checkExistingReview.asObservable();
    }

    get reviewReservation() {
        
        // return forkJoin({
        //     reservation: this.reservationById.pipe(), //should complete to work
        //     review: this.checkExistingReview.pipe() //should complete to work example take(1), first()
        // })
        return combineLatest([
            this.reservationById,
            this.checkExistingReview
        ])
        // return zip([
        //     this.reservationById,
        //     this.checkExistingReview
        // ])
        // .subscribe(
        //    ([reservationById, checkExistingReview]) => {

        //    }
        // )
    }
    
    getReservations(loadingCtrl: LoadingController): Observable<any> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
                }   

                return this.appHttpClient.get(environment.endpoints.store.reservation); 
            }),
            map((reservations: any) => {
                let mapReservations = [];
                reservations.forEach((rsrv, index) => {
                    const newWishDate = this.getUtcOffset(new Date(rsrv.wishDate))
                    rsrv.wishDate = newWishDate;
                     
                    // if(index === 1) {
                    //     rsrv.dealId = 1
                    // } else {
                    //     rsrv.dealId = null;
                    // }
                    
                    mapReservations.push(rsrv);
                });

                return mapReservations;
            }),
            catchError(error => {
                debugger;
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στις έγκυρες κρατήσεις');
                loadingCtrl.dismiss();
                return EMPTY;
                // return of(null);
                // return throwError(ErrorCodes.NO_CONNECTION_ESTABILISHED);
            })
        )
    }

    getUtcOffset(date: Date): Date {
        return moment(date).add(moment(date).utcOffset(),'minutes').toDate();
    }

    getCanceledReservations(loadingCtrl: LoadingController): Observable<any> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
                }   

                return this.appHttpClient.get(environment.endpoints.store.cancelReservation);
            }),
            catchError(error => {
                debugger;
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στις ακυρωμένες κρατήσεις');
                loadingCtrl.dismiss();
                return EMPTY;
               
                // return of(null);
                // return throwError(ErrorCodes.NO_CONNECTION_ESTABILISHED);
            })
        )
    }

    cancelReservation(reservationId: number): Observable<any> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
                }   

                return this.appHttpClient.delete(environment.endpoints.store.reservation + '/' + reservationId);
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην ακύρωση της κράτησης');
                return EMPTY;
                // return throwError(ErrorCodes.NO_CONNECTION_ESTABILISHED);
            })
        )
    }

    editReservation(reservationId: number) {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
                }   

                const request = {
                    reservationId: reservationId
                }

                return this.appHttpClient.put(environment.endpoints.store.reservation, request);
            })
        )
    }

    checkForExistingReview(reservationId: number): Observable<ReviewResp> {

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
                            "key": "reservationId",
                            "mark": "=",
                            "value": reservationId.toString()
                        }
                    ]
                }

                return this.appHttpClient.post(environment.endpoints.store.reviews, request);
            }),
            // take(1),
            map((review: any) => {

                let mappedReview: ReviewResp;
                if(review.data[0]) {
                    
                    mappedReview = {
                        header: {
                            comment: review.data[0].header.comment,
                            companyid: review.data[0].header.companyId,
                            createdate: this.getUtcOffset(new Date(review.data[0].header.createdate)),
                            reservationid: review.data[0].header.reservationid,
                            averageStars: review.data[0].header.stars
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
                this.errorService.presentFailedAlert('Οουπς Πρόβλημα στην εμφάνιση της κριτική σας', err);
                return EMPTY;
            })
        )
    }

    fetchReservationById(reservationId: number) {
        
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
                }   

                return this.appHttpClient.get(environment.endpoints.store.reservation + '/' + reservationId); //id = 63 pou paizei
            }),
            // take(1),
            map((reservationInfo: any) => {
                console.log(reservationInfo)
                let reservation: Reservations = {
                    address: reservationInfo.address,
                    comment: reservationInfo.comment,
                    companyAttachmentId: reservationInfo.companyAttachmentId,
                    companyBannerId: reservationInfo.companyBannerId,
                    companyId: reservationInfo.companyId,
                    couponcode: reservationInfo.couponcode,
                    discount: reservationInfo.discount,
                    fullname: reservationInfo.fullname,
                    id: reservationInfo.id,
                    people: reservationInfo.people,
                    phone: reservationInfo.phone,
                    pointsburned: reservationInfo.pointsburned,
                    price: reservationInfo.price,
                    quantity: reservationInfo.quantity,
                    storeName: reservationInfo.storeName,
                    storeType: reservationInfo.storeType,
                    wishDate: reservationInfo.wishDate,
                    cancelled: reservationInfo.cancelled,
                    dealId: reservationInfo.id === 65 ? 1 : 0
                };

                return reservation;
            }),
            tap((reservation: Reservations) => {
                this._reservationById.next(reservation);
            }),
            catchError(err => {
                this.errorService.presentFailedAlert('Fetch reservation Error', err);
                return EMPTY;
            })
        )
    }

    
}