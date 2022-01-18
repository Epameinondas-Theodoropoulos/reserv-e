import { Injectable } from "@angular/core";
import { ToastController } from "@ionic/angular";
import { IonIntlTelInputModel } from "ion-intl-tel-input";
import { EMPTY, forkJoin, Observable, of, Subject, throwError } from "rxjs";
import { catchError, map, switchMap, take, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodesEnum, StoreTypeIdEnum } from "src/app/shared/models/enums.model";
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
        private errorService: ErrorService,
        private toastCtrl: ToastController
    ){}

    private _userProperties$ = new Subject<{ fullname: { firstname: string; lastname: string; }; email: string; phone: string; }>();

    private _phone$ = new Subject<IonIntlTelInputModel>();

    get phone () {
        return this._phone$.asObservable();
    }

    get userProperties() {
        return this._userProperties$.asObservable();
    }

    fetchUserProperties(): Observable<{ fullname: { firstname: string; lastname: string; }; email: string; phone: string; }> {

        let fullname: Observable<{
            firstname: string;
            lastname: string;
        }> = this.authService.fullname;

        let email: Observable<string> = this.authService.email;
        let phone: Observable<string> = this.authService.phone;

        return forkJoin({
            fullname: fullname.pipe(take(1)),
            email: email.pipe(take(1)),
            phone: phone.pipe(take(1)),
        }).pipe(
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση του λογαριασμού');
                return EMPTY;
                // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
            }),
            tap(userProperties => {
                // this._userProperties$.next(userProperties);
            })
        )
    }

    fetchPhone(): Observable<any> {
        return this.authService.phone
        .pipe(
            take(1),
            tap(phone => {
                let phoneBackEnd: IonIntlTelInputModel = {
                    dialCode: '+30',
                    internationalNumber: '+30 697 066 5990',
                    isoCode: 'gr',
                    nationalNumber: '697 066 5991'
                  }
                this._phone$.next(phoneBackEnd);
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση του τηλεφώνου');
                return EMPTY;
                // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
            })
        )
    }

    changePhoneSendSms(phone: IonIntlTelInputModel): Observable<any> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                const request = {
                    phone
                }

                // return this.appHttpClient.post(environment.endpoints.store., request);
                return of('Success')
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην αλλαγή τηλεφώνου');
                return EMPTY;
                // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
            })
        )
    }

    confirmationUuidSms(smsCode: string) {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                const request = {
                    smsCode
                }

                // return this.appHttpClient.post(environment.endpoints.store., request);
                return of('Success')
            }),
            catchError(error => {
                this.errorService.generalFailedAlert('Οουπς', 'Βάλατε λάθος κωδικό');
                return EMPTY;
                // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
            })
        )
    }

    changePassword(confPassword: string, password: string): Observable<any> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                const request = {
                    password,
                    confPassword
                }

                return this.appHttpClient.post(environment.endpoints.auth.passwordreset, request);
                // // return throwError('Προβλημα με τον προηγούμενο κωδικό');
                // return of(true);
            }),
            tap(resp => {
                if(!resp) {
                    this.errorService.generalFailedAlert('Οουπς', 'Λαθος ισχύον κωδικός');
                }
                
            }),
            catchError(error => {
                
                this.errorService.generalFailedAlert('Οουπς', 'Προβλημα με την αλλαγή κωδικού');
                return of(false);
            })
        )
    }

    async passwordChangeToast(success: boolean) {
        let message: string;
        if(success) {
            message = `Ο κωδικός σας άλλαξε με επιτυχία`;
        } else {
            message = `Εισάγατε λάθος τον τρέχον κωδικό σας`;
        }
        const toast = await this.toastCtrl.create({
          message: message,
          duration: 1000,
          position: "bottom"
        })
        await toast.present();
    }

}