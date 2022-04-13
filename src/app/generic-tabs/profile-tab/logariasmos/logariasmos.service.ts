import { Injectable } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { ToastController } from "@ionic/angular";
import { IonIntlTelInputModel } from "ion-intl-tel-input";
import { upperFirst } from "lodash";
import { EMPTY, forkJoin, Observable, of, Subject, throwError } from "rxjs";
import { catchError, delay, map, switchMap, take, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodesEnum, ServerRespEnum, StoreTypeIdEnum } from "src/app/shared/models/enums.model";
import { ErrorService } from "src/app/shared/services/error.service";

@Injectable({ providedIn: "root" })
export class LogariasmosService {
    constructor(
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

    private _phoneAccount$ = new Subject<IonIntlTelInputModel>();

    get phoneAccount () {
        return this._phoneAccount$.asObservable();
    }

    fetchUserProperties(): Observable<{ fullname: { firstname: string; lastname: string; }; email: string; phone: IonIntlTelInputModel; image: string }> {

        let fullname: Observable<{
            firstname: string;
            lastname: string;
        }> = this.authService.fullname;

        let email: Observable<string> = this.authService.email;
        let phone: Observable<IonIntlTelInputModel> = this.authService.phone;
        let image: Observable<string> = this.authService.image;

        return forkJoin({
            fullname: fullname.pipe(take(1)),
            email: email.pipe(take(1)),
            phone: phone.pipe(take(1)),
            image: image.pipe(take(1))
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
                // let phoneBackEnd: IonIntlTelInputModel = {
                //     dialCode: '+30',
                //     internationalNumber: '+306970564560',
                //     isoCode: 'gr',
                //     nationalNumber: '6970564560'
                //   }
                this._phone$.next(phone);
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση του τηλεφώνου');
                return EMPTY;
                // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
            })
        )
    }

    changePhoneSendSms(phone: IonIntlTelInputModel): Observable<boolean> {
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
                return of(true)
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην αλλαγή τηλεφώνου');
                return EMPTY;
                // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
            })
        )
    }

    confirmationUuidSms(smsCode: string, phone: IonIntlTelInputModel) {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                const request = {
                    smsCode: smsCode,
                    phone: phone
                }
                // return this.appHttpClient.post(environment.endpoints.store., request);
                return of(true)
            }),
            tap((resp) => {
                if(resp) {
                    const trimedPhone: IonIntlTelInputModel = {
                        dialCode: phone.dialCode,
                        isoCode: phone.isoCode,
                        internationalNumber: phone.internationalNumber.replace(/\s/g, ''),
                        nationalNumber: phone.nationalNumber.replace(/\s/g, '')
                    }
                    this._phoneAccount$.next(trimedPhone);
                    this.authService.updatePhone(trimedPhone);
                } else {
                    throw new Error();
                }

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

                // return this.appHttpClient.post(environment.endpoints.auth.passwordreset, request);
                // // return throwError('Προβλημα με τον προηγούμενο κωδικό');
                return of(true);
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

    submitProfileChanges(logariasmosForm: FormGroup) {
        const request = {
            email: logariasmosForm.value.email,
            firstname: logariasmosForm.value.firstname,
            lastname: logariasmosForm.value.lastname,
            // phone: logariasmosForm.value.phone,
            image: logariasmosForm.value.image
        }
        console.log(request)
        return this.authService.userId
        .pipe(
            take(1),
            delay(1500),
            switchMap((userId: number) => {
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   
                return of(true);
            }),
            tap(resp => {
                this.logariasmoChangeToast(resp);
                if(resp) {
                    this.authService.updateUserInfo(request);
                }
            }),
            catchError(error => {
                this.errorService.generalFailedAlert('Οουπς', 'Προβλημα με την αλλαγές σας');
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

    async logariasmoChangeToast(success: boolean) {
        let message: string;
        if(success) {
            message = `Οι αλλαγές σας αποθηκεύτηκαν με επιτυχία`;
        } else {
            message = `Έχετε εισάγει λάθος στοιχεία`;
        }
        const toast = await this.toastCtrl.create({
          message: message,
          duration: 1000,
          position: "bottom"
        })
        await toast.present();
    }

}