import { Injectable } from "@angular/core";
import { EMPTY, forkJoin, Observable, of, Subject, throwError } from "rxjs";
import { catchError, map, switchMap, take, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodes, StoreTypeIdEnum } from "src/app/shared/models/enums.model";
import { ListingStore } from "src/app/shared/models/ListingStore.model";
import { ListingStores } from "src/app/shared/models/listingStores.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { ErrorService } from "src/app/shared/services/error.service";
import { environment } from "src/environments/environment";

@Injectable({ providedIn: "root" })
export class LogariasmosService {
    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService
    ){}

    private _userProperties$ = new Subject<{ fullname: { firstname: string; lastname: string; }; email: string; }>();

    get userProperties() {
        return this._userProperties$.asObservable();
    }

    fetchUserProperties(): Observable<{ fullname: { firstname: string; lastname: string; }; email: string; }> {

        let fullname: Observable<{
            firstname: string;
            lastname: string;
        }> = this.authService.fullname;

        let email: Observable<string> = this.authService.email;

        return forkJoin({
            fullname: fullname.pipe(take(1)),
            email: email.pipe(take(1))
        }).pipe(
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση του λογαριασμού');
                return EMPTY;
                // return throwError(ErrorCodes.NO_CONNECTION_ESTABILISHED);
            }),
            tap(userProperties => {
                this._userProperties$.next(userProperties);
            })
        )
    }

    changePhone(phone: string): Observable<any> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
                }   

                const request = {
                    phone
                }

                // return this.appHttpClient.post(environment.endpoints.store., request);
                return of('Success')
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην ακύρωση της κράτησης');
                return EMPTY;
                // return throwError(ErrorCodes.NO_CONNECTION_ESTABILISHED);
            })
        )
    }

    changePassword(oldPassword: string, newPassword: string): Observable<any> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
                }   

                const request = {
                    oldPassword,
                    newPassword
                }

                // return this.appHttpClient.post(environment.endpoints.store., request);
                // return throwError('Προβλημα με τον προηγούμενο κωδικό');
                return of(true);
            }),
            catchError(error => {
                debugger;
                this.errorService.generalFailedAlert('Οουπς', 'Προβλημα με τον προηγούμενο κωδικό');
                return of(false);
            })
        )
    }

}