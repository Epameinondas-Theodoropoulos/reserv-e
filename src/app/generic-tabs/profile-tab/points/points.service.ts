import { Injectable } from "@angular/core";
import { EMPTY, forkJoin, Observable, of, ReplaySubject, Subject, throwError } from "rxjs";
import { catchError, map, mergeMap, switchMap, take, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodes } from "src/app/shared/models/enums.model";
import { ApplicationHttpClient, IRequestOptions } from "src/app/shared/services/base-data.service";
import { ErrorService } from "src/app/shared/services/error.service";
import { environment } from "src/environments/environment";
import * as moment from 'moment';
import { HttpParams } from "@angular/common/http";
import { PointsConfiguration, ReservationsValidMock } from "src/app/shared/services/mock-data.service";
import { Reservations } from "src/app/shared/models/Reservations.model";
import { PointsOffers } from "src/app/shared/models/PointsOffers.model";


@Injectable({ providedIn: "root" })
export class PointsService {

    private _reservations$ = new Subject<Reservations[]>();
    private _allPoints$ = new Subject<PointsOffers>();

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService
    ) {}

    get reservationsAllPoints() {
        return forkJoin({
            reservations: this.fetchReservations(),
            pointsOffers: this.fetchAllPointsOffersOneEndPoint()
        });
    }

    // get reservations() {
    //     return this._reservations$.asObservable().pipe(take(1));
    // }

    // get allPoints() {
    //     return this._allPoints$.asObservable().pipe(take(1));
    // }

    fetchPoints() {
        return this.authService.points.pipe(
            map(points => points = 1250)
        );
    }

    fetchReservations(): Observable<Reservations[]> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
                }   

                return of(ReservationsValidMock);
                // return this.appHttpClient.get(environment.endpoints.store.reservation); 
            }),
            map((reservations: any) => {
                if(!reservations || reservations?.length === 0) {
                    return [];
                }
                // let mapReservations: Reservations[] = [];
                // reservations.forEach(rsrv => {
                //     const newWishDate = this.getUtcOffset(new Date(rsrv.wishDate))
                //     rsrv.wishDate = newWishDate;
                //     mapReservations.push({...rsrv, pointswon: 250});
                // });
                // return mapReservations;
            }),
            // tap(mapReservations => {
            //     if(!mapReservations) {
            //         throw new Error(ErrorCodes.NOT_FOUND);
            //     }
            //     // this._reservations$.next(mapReservations);
            // }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Προβλημα με την εύρεση των κρατήσεων', 'profile-tab/points');
                return of(undefined);
            })
        )
    }

    getUtcOffset(date: Date): Date {
        return moment(date).add(moment(date).utcOffset(),'minutes').toDate();
    }

    fetchAllPointsOffersOneEndPoint(): Observable<PointsOffers> {
        return of(PointsConfiguration)
        // return this.appHttpClient.get(environment.endpoints.store.pointsConfiguration)
        .pipe(
            map((allPointsArr: any[]) => {
                console.log(allPointsArr)
                if( !allPointsArr || allPointsArr.length < 4) {
                    throw new Error(ErrorCodes.NOT_FOUND);
                }
                const pointsInfo = allPointsArr.filter(points => points.companytype === 0)
                const allPoints = allPointsArr.filter(points => points.companytype !== 0);
                const pointsOffers: PointsOffers = {
                    points: allPoints,
                    pointsInfo: pointsInfo
                }
                return pointsOffers;
            }),
            // tap(pointsOffers => {
            //     this._allPoints$.next(pointsOffers);
            // }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Προβλημα με την εύρεση των προσφορών των πόντων','profile-tab/points');
                return of(undefined);
            })
        )
    }
}