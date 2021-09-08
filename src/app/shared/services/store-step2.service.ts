import { Injectable } from "@angular/core";
import { ToastController } from "@ionic/angular";
import { Observable, of, throwError } from "rxjs";
import { delay, map, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodes, StoreTypeIdEnum } from "src/app/shared/models/enums.model";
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

    
    fetchPeopleAvailabilityRakadika() {
        //me to pou pataei imera kai kalei to availability gia kathe +/- atomou tha mas gyrnaei tis diathesimes wres kai lepta. 
        // Opote ston picker tha emfanizw mono auta pou mas dinei diathesima. 
        // opote xrisimopoioume to idio call alla vazoume kai ton typo tou magaziou pou zitaei to availability alla tha gyrnaei diaforetika
    }


    fetchPeopleAvailability(storeId: number, dateFrom: Date, dateTo: Date, persons: number, storeType?: number): Observable<any> {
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
            // take(1),
            map((availabilityDays: any) => {
                 //: {availability: boolean, date: string}[]
                debugger;
                let mapAvailabilityDays = [];
                if(storeType === StoreTypeIdEnum.rakadika) {
                    availabilityDays.forEach((day, index) => {
                        const dayAvailability = this.getUtcOffset(new Date(day.date));
                        day.date = dayAvailability;
                        const newMap = {
                            ...day,
                            daytimes: [
                                {
                                    hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                    minutes: '00',
                                    discount: '5'
                                },
                                {
                                    hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                    minutes: '30',
                                    discount: '50'
                                },
                                {
                                    hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                    minutes: '00',
                                    discount: '5'
                                },
                                {
                                    hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                    minutes: '00',
                                    discount: '5'
                                },
                                {
                                    hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                    minutes: '30',
                                    discount: '10'
                                },
                                {
                                    hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                    minutes: '00',
                                    discount: '0'
                                },
                            ]
                        }
                        mapAvailabilityDays.push(newMap);
                    });
                   return mapAvailabilityDays; 
                }
                debugger;
                availabilityDays.forEach(day => {
                    const dayAvailability = this.getUtcOffset(new Date(day.date));
                    day.date = dayAvailability;
                    mapAvailabilityDays.push(day);
                });
                // return of(mapAvailabilityDays);
               return mapAvailabilityDays;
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