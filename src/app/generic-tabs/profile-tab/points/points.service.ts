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


@Injectable({ providedIn: "root" })
export class PointsService {

    private _reservations$ = new Subject();
    private _mapPoints$ = new Subject();
    private _mapPointsR$ = new Subject();
    private _allPoints$ = new Subject();

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService
    ) {
        
    }

    get reservations() {
        return this._reservations$.asObservable();
    }

    get pointsOffers() {
        return this._mapPoints$.asObservable();
    }

    get pointsOffersR() {
        return this._mapPointsR$.asObservable();
    }

    get allPoints() {
        return this._allPoints$.asObservable();
    }

    fetchPoints() {

        return this.authService.points.pipe(
            map(points => points = 1250)
        );
        // return this.authService.userId
        // .pipe(
        //     take(1),
        //     switchMap((userId: number) => {
        //         console.log('fetch 1250 points')
        //         return of(1250);
        //     }),
        //     catchError(error => {
        //         this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην ακύρωση της κράτησης');
        //         return EMPTY;
        //         // return throwError(ErrorCodes.NO_CONNECTION_ESTABILISHED);
        //     }),
        //     tap(points => {
        //         this._points$.next(points);
        //     })
        // )
    }

    fetchReservations(): Observable<any> {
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
                reservations.forEach(rsrv => {
                    const newWishDate = this.getUtcOffset(new Date(rsrv.wishDate))
                    rsrv.wishDate = newWishDate;
                    mapReservations.push({...rsrv, points: 250});
                });
                return mapReservations;
            }),
            tap(mapReservations => {
                this._reservations$.next(mapReservations);
            })
        )
    }

    getUtcOffset(date: Date): Date {
        return moment(date).add(moment(date).utcOffset(),'minutes').toDate();
    }


    fetchPointsOffers(participationPoints: boolean, storeType?: number ): Observable<any> {
        const request = {
            participationPoints: participationPoints
        }

        const params: HttpParams = this.appHttpClient.transformParams(request);
        const options: IRequestOptions = {
            params: params
        }

        return this.appHttpClient.get(environment.endpoints.store.pointsConfiguration + '/' + 1, options)
        .pipe(
            tap(mapPoints => {
                debugger;
                this._mapPoints$.next(mapPoints);
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην επιστροφή των προσφορών');
                return EMPTY;
                // return throwError(ErrorCodes.NO_CONNECTION_ESTABILISHED);
            }),
        )
    }

    fetchPointsOffersR(participationPoints: boolean, storeType?: number ): Observable<any> {
        const request = {
            participationPoints: participationPoints
        }

        const params: HttpParams = this.appHttpClient.transformParams(request);
        const options: IRequestOptions = {
            params: params
        }

        return this.appHttpClient.get(environment.endpoints.store.pointsConfiguration + '/' + 2, options)
        .pipe(
            tap(mapPoints => {
                debugger;
                this._mapPointsR$.next(mapPoints);
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην επιστροφή των προσφορών');
                return EMPTY;
                // return throwError(ErrorCodes.NO_CONNECTION_ESTABILISHED);
            }),
        )
    }

    fetchAllPointsOffers(participationPoints: boolean) {
        const request = {
            participationPoints: participationPoints
        }

        const params: HttpParams = this.appHttpClient.transformParams(request);
        const options: IRequestOptions = {
            params: params
        }

        let clubs$ = this.appHttpClient.get(environment.endpoints.store.pointsConfiguration + '/' + 1, options);
        let rakadika$ = this.appHttpClient.get(environment.endpoints.store.pointsConfiguration + '/' + 2, options);

        return forkJoin({
            clubs$,
            rakadika$
        }).pipe(
            tap((allPoints: any) => {
                let allPointsArr = allPoints.clubs$.concat(allPoints.rakadika$);
                this._allPoints$.next(allPointsArr);
            })
        )
    }

}