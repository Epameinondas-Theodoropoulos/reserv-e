import { HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { IonIntlTelInputModel } from "ion-intl-tel-input";
import { EMPTY, forkJoin, Observable, of, throwError } from "rxjs";
import { catchError, delay, map, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { Details } from "src/app/shared/models/Details.model";
import { ErrorCodes } from "src/app/shared/models/enums.model";
import { Reservation } from "src/app/shared/models/Reservation.model";
import { ApplicationHttpClient, IRequestOptions } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";
import { ErrorService } from "./error.service";

@Injectable()
export class StoreStep3Service {

    details: Details = {
        cancelationChangeReservation: "megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....",
        rulesOfStore: "rulesOfStorerulesOfStorerulesOf....StorerulesOfStorerulesOfStorerulesOfStorerul....esOfStorerulesOfStorerulesOfStorerulesOfStorerulesOfStore"
    }

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService
    ){}

    getPointsOffers(storeType: number, participationPoints: boolean): Observable<any> {
        const request = {
            participationPoints: participationPoints
        }

        const params: HttpParams = this.appHttpClient.transformParams(request);
        const options: IRequestOptions = {
            params: params
        }
        return this.appHttpClient.get(environment.endpoints.store.pointsConfiguration + '/' + storeType, options).pipe(
            catchError(error => {
                console.log('getPointsOffers: ', error);
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση των Πόντων');
                return EMPTY;
                // return throwError(ErrorCodes.NO_CONNECTION_ESTABILISHED);
            })
        )
    }

    getUserPoints():Observable<any> {
        return this.authService.points;
    }

    getFullname():Observable<{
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

        let phone: Observable<string> = this.authService.phone;

        return forkJoin({
            fullname: fullname.pipe(take(1)),
            phone: phone.pipe(            
                map(userProperties => {
                let phoneBackEnd: IonIntlTelInputModel = {
                    dialCode: '+30',
                    internationalNumber: '+30 697 066 5990',
                    isoCode: 'gr',
                    nationalNumber: '697 066 5991'
                  }
                  return null//phoneBackEnd.internationalNumber;
            }), take(1)),
        }).pipe(
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση του λογαριασμού');
                return EMPTY;
                // return throwError(ErrorCodes.NO_CONNECTION_ESTABILISHED);
            })
        )
    }


    getDetails(companyId: number) { 
        return of(this.details).pipe(
            delay(200)
        );
    }


}