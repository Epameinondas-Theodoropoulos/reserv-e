import { Injectable } from "@angular/core";
import { ToastController } from "@ionic/angular";
import { EMPTY, of, throwError } from "rxjs";
import { catchError, switchMap, take } from "rxjs/operators";
import { ErrorCodesEnum, ServerRespEnum } from "src/app/shared/models/enums.model";
import { ErrorService } from "src/app/shared/services/error.service";
import { AuthService } from "../auth.service";

@Injectable({
    providedIn: "root"
  })
export class ForgetPasswordService {
  constructor(
    private authService: AuthService,
    private errorService: ErrorService,
    private toastCtrl: ToastController
  ){}

  forgetPasswordSendUuidToEmail(emailInput: String) {
      return of(true).pipe(
        catchError(error => {
          this.errorService.presentFailedAlert('Οουπς', error);
          return EMPTY;
          // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
      })
      )
    }

    confirmPassword(password: string) {
      return of(ServerRespEnum.SUCCESS)
      .pipe(
        catchError(error => {
          this.errorService.presentFailedAlert('Οουπς', 'Βάλατε λάθος κωδικό');
          return EMPTY;
          // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
      }))
    }


    confirmationSendUuidFromEmail(emailCode: string) {
      const request = {
          emailCode
      };

      // return this.appHttpClient.post(environment.endpoints.store., request);
      return of(ServerRespEnum.SUCCESS)
      .pipe(
        catchError(error => {
          this.errorService.presentFailedAlert('Οουπς', 'Βάλατε λάθος κωδικό');
          return EMPTY;
          // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
      }))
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
        duration: 2000,
        position: "bottom",
        cssClass: 'toast-class',
        animated: true
      })
      await toast.present();
  }

}