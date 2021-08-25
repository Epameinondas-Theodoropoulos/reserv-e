import { Injectable } from "@angular/core";
import { ToastController } from "@ionic/angular";
import { Observable, of, throwError } from "rxjs";
import { delay, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodes } from "src/app/shared/models/enums.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";
import * as moment from 'moment';

@Injectable()
export class StoreStep2Service {

    DURATION = 'month';
    // DURATION = 'weeks'

    constructor(
        private authService: AuthService,
        private appHttpClient: ApplicationHttpClient,
        private toastCtrl: ToastController
        ){}

    getPeriodFromAdmin(): Observable<any> {

        return of(this.DURATION).pipe(
            delay(500)
        );
    }

    


    // storeId(number), reservationDate (date), persons(number)
    fetchPeopleAvailability(storeId: number, dateFrom: Date, dateTo: Date, persons: number): Observable<any> {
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
                    dateFrom,
                    dateTo,
                    persons
                }
                return this.appHttpClient.post(environment.endpoints.store.availabilityAll, request);
            }),
            take(1),
            switchMap((availabilityDays: any) => {
                let mapAvailabilityDays = [];
                availabilityDays.forEach(day => {
                    const dayAvailability = this.getUtcOffset(new Date(day.date));
                    day.date = dayAvailability;
                    mapAvailabilityDays.push(day)
                });
                return of(mapAvailabilityDays);
            })
        )
    }

    getUtcOffset(date: Date): Date {
        return moment(date).add(moment(date).utcOffset(),'minutes').toDate();
      }

    //prepei na valoume stripe gia na ginete propliromi enos posou gia tis imeres typou (prwtoxronia, pasxa ktlp), 
    // tatugxrona an mpei auto eneropoioume kai tin leitourgia tou an perasei ton arithmo atomwn pou exoume orisei tha tou zitaei mia propliromi gia to magazi. 
    MaximumPeopleForApp = {
        clubsNum: 20,
        rakadikaNum: 20,
        mpouzoukiaNum: 15
    }
    fetchMaximumPeopleForApp() {
        return of(this.MaximumPeopleForApp).pipe(delay(500));
    }


    async availabilityToast() {
        const toast = await this.toastCtrl.create({
          message: `Μη διαθέσιμη χωρητικότητα`,
          duration: 1000
        })
        await toast.present();
      }
}