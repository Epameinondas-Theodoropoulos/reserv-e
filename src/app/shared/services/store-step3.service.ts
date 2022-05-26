import { HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { IonIntlTelInputModel } from "ion-intl-tel-input";
import { EMPTY, forkJoin, Observable, of, Subject, throwError } from "rxjs";
import { catchError, delay, map, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { Details } from "src/app/shared/models/Details.model";
import { ApplicationHttpClient, IRequestOptions } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";
import { ErrorCodesEnum } from "../models/enums.model";
import { PointsConfiguration } from "../models/PointsOffers.model";
import { Reservation } from "../models/Reservation.model";
import { TempSeats } from "../models/TempSeats.model";
import { ErrorService } from "./error.service";
import { DETAILS, POINTS_OFFERS } from "./mock-data.service";

@Injectable()
export class StoreStep3Service {
    
    private _tempSeats = new Subject<any>();

    get tempSeats(): Observable<boolean> {
        return this._tempSeats.pipe(
            switchMap((tempSeats: TempSeats) => this.updateTempSeats(tempSeats)),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην κράτηση των θέσεων');
                return EMPTY;
            })
        );
    }

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService
    ){}

    getPointsOffers(storeId: number, participationPoints: boolean): Observable<PointsConfiguration[]> {
        const request = {
            participationPoints: participationPoints
        }

        const params: HttpParams = this.appHttpClient.transformParams(request);
        const options: IRequestOptions = {
            params: params
        }

        if(participationPoints) {
            let points = POINTS_OFFERS.filter(p => p.storeId === storeId);
            return of(points)
            // return this.appHttpClient.get(environment.endpoints.store.pointsConfiguration + '/' + storeType, options)
            .pipe(
                catchError(error => {
                    console.log('getPointsOffers: ', error);
                    this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση των Πόντων');
                    return EMPTY;
                    // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
                })
            )
        }

        return of(null);
    }

    getUserPoints(): Observable<number> {
        return this.authService.points;
    }

    getFullname(): Observable<{
        firstname: string;
        lastname: string
      }> {
        return this.authService.fullname;
    }

    fetchUserProperties(): Observable<{ fullname: { firstname: string; lastname: string; }; phone: IonIntlTelInputModel; }> {

        let fullname: Observable<{
            firstname: string;
            lastname: string;
        }> = this.authService.fullname;

        let phone: Observable<IonIntlTelInputModel> = this.authService.phone;

        return forkJoin({
            fullname: fullname.pipe(take(1)),
            phone: phone.pipe(            
                map(userProperties => {
                let phoneBackEnd: IonIntlTelInputModel = {
                    dialCode: '+30',
                    internationalNumber: '+306970665990',
                    isoCode: 'gr',
                    nationalNumber: '6970665990'
                  }
                  return phoneBackEnd; //null
            }), take(1)),
        }).pipe(
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση του λογαριασμού');
                return EMPTY;
                // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
            })
        )
    }

    getDetails(storeId: number): Observable<Details> { 
        return of(DETAILS).pipe(
            delay(200)
        );
    }

    updateTempSeats(tempSeats: TempSeats): Observable<boolean> {
        //pios xristis pairnetai apo to token pou tha pigainei mazi sto backend
        return of(tempSeats.tempReserved).pipe(
            delay(200)
        );
    }

    reserveTempSeats(tempSeats: TempSeats): void {
        this._tempSeats.next(tempSeats);
    }

    sendReservation(reservation: Reservation): Observable<boolean> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                console.log(reservation)
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                // return of(true);
                return this.appHttpClient.post<boolean>(environment.endpoints.store.reservation, reservation);
            }),
            catchError(error => {
                // Prepei na epistrefei error se periptwsi pou egine kratisi alla i thesi i i diathesimotita den einai pleon  diathesimi. Me ayto to 
                // error tha ton gyrname pisw sthn kratisi sto step2 me ena minima: 'I diathesimotita teleiwse gia thn thesi pou epilexate'
                this.errorService.generalFailedAlert('Οουπς', 'Πρόβλημα στην αποστολή της κράτησης');
                return of(false);

            })
        )
    }
}