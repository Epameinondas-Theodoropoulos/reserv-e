import { Injectable } from "@angular/core";
import { ToastController } from "@ionic/angular";
import { Observable, of, throwError } from "rxjs";
import { delay, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodes } from "src/app/shared/models/enums.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";

@Injectable()
export class StoreStepDealsService {
    constructor(
        private authService: AuthService,
        private appHttpClient: ApplicationHttpClient,
        private toastCtrl: ToastController
    ){

    }

        fetchPeopleAvailability(storeId: number, reservationDate: Date, persons: number): Observable<any> {
            debugger;
            let PeopleAvailability: boolean = Math.floor(Math.random() * 21) > 10 ? true : false;
            // return of(PeopleAvailability).pipe(delay(500));
            return this.authService.userId
            .pipe(
                take(1),
                switchMap((userId: number) => {
                    
                    if(!userId) {
                        return throwError(ErrorCodes.UNAUTHORIZED_USER);
                    }   
    
                    const request = {
                        storeId,
                        reservationDate,
                        persons
                    }
                    debugger;
                    return this.appHttpClient.post(environment.endpoints.store.availability, request);
                }),
                take(1),
                switchMap((availability: any) => {
                    return of(availability);
                })
            )
        }

        async availabilityToast() {
            const toast = await this.toastCtrl.create({
              message: `Μη διαθέσιμη χωρητικότητα`,
              duration: 1000
            })
            await toast.present();
          }
}