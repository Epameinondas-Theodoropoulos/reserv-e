import { HttpResponse, HttpEvent } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { throwError, of, EMPTY, Observable } from "rxjs";
import { take, switchMap, delay, catchError } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodesEnum } from "src/app/shared/models/enums.model";
import { Reservation } from "src/app/shared/models/Reservation.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";
import { enter_leavingAnimation } from "../animation";
import { ErrorService } from "./error.service";
import { StorageService } from "./storage.service";
import { MenuController, NavController } from '@ionic/angular';

@Injectable()
export class ConfirmationService {
    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService,
        private storage: StorageService,
        private router: Router,
        private navCtrl: NavController
    ){}

    sendReservation(reservation: Reservation): Observable<boolean> {
        return this.authService.userId
        .pipe(
            delay(2000),
            take(1),
            switchMap((userId: number) => {
                console.log(reservation)
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                return of(true);
                // return this.appHttpClient.post(environment.endpoints.store.reservation, reservation);
            }),
            catchError(error => {
                // Prepei na epistrefei error se periptwsi pou egine kratisi alla i thesi i i diathesimotita den einai pleon  diathesimi. Me ayto to 
                // error tha ton gyrname pisw sthn kratisi sto step2 me ena minima: 'I diathesimotita teleiwse gia thn thesi pou epilexate'
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην αποστολή της κράτησης', 'confirmation');
                // if(error === ErrorCodesEnum.UNAUTHORIZED_USER) {
                //     this.storage.set('redirection', {
                //       page: 'store-step3',
                //       url: {
                //         reservation: this.router.url.replace('confirmation', 'store-step3')
                //       }
                //     });
                //     const options: NavigationOptions = {
                //       replaceUrl: true,
                //       animation: enter_leavingAnimation,
                //     }
                //     this.navCtrl.navigateForward('/auth', options);
                // }
                return EMPTY;

            })
        )
    }


}