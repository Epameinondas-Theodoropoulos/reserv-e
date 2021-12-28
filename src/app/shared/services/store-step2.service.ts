import { Injectable } from "@angular/core";
import { ToastController } from "@ionic/angular";
import { Observable, of, throwError, EMPTY } from "rxjs";
import { catchError, debounceTime, delay, distinctUntilChanged, map, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodes } from "src/app/shared/models/enums.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";
import * as moment from 'moment';
import { Availability } from "../models/Availability.model";
import { ErrorService } from "./error.service";
import { ActivatedRoute, Router } from "@angular/router";

@Injectable()
export class StoreStep2Service {

    DURATION = 'month';

    constructor(
        private authService: AuthService,
        private appHttpClient: ApplicationHttpClient,
        private toastCtrl: ToastController,
        private errorService: ErrorService,
        private router: Router,
        private route: ActivatedRoute
    ){}

    getPeriodFromAdmin(): Observable<any> {

        return of(this.DURATION).pipe(
            delay(500)
        );
    }

    fetchPeopleAvailability(storeId: number, dateFrom: Date, dateTo: Date, persons: number, storeType?: number, reservationId?: number, fromPage?: string): Observable<Availability[]> {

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
                    persons,
                    storeType
                };
                return this.appHttpClient.post(environment.endpoints.store.availabilityAll, request);
            }),
            map((availabilityDays: any) => {

                let mapAvailabilityDays: Availability[] = [];
                // if(storeType === StoreTypeIdEnum.rakadika) {
                //     const dayTimes: DayTimes[] = [
                //         {
                //             hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //             minutes: '00',
                //             discount: '5'
                //         },
                //         {
                //             hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //             minutes: '30',
                //             discount: '10'
                //         },
                //         {
                //             hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //             minutes: '00',
                //             discount: '15'
                //         },
                //         {
                //             hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //             minutes: '00',
                //             discount: '20'
                //         },
                //         {
                //             hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //             minutes: '30',
                //             discount: '25'
                //         },
                //         {
                //             hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //             minutes: '00',
                //             discount: '30'
                //         },
                //     ]
                //     availabilityDays.forEach((day, index) => {
                //         const dayAvailability = this.getUtcOffset(new Date(day.date));
                //         day.date = dayAvailability;
                //         const newMap = {
                //             ...day,
                //             dayTimes: index % 2 === 0 ? dayTimes : [] 
                //         }
                //         mapAvailabilityDays.push(newMap);
                //     });
                //    return mapAvailabilityDays; 
                // }

                if(availabilityDays && availabilityDays.length > 0 ) {
                    availabilityDays.forEach(day => {
                        const dayAvailability = this.getUtcOffset(new Date('2021-12-31'));
                        day.date = dayAvailability;
                        day.availability = Math.floor(Math.random() * 21) > 5 ? true : false;
    
                        day.dayTimes = [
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
                                        discount: '15'
                                    },
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '00',
                                        discount: '20'
                                    },
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '30',
                                        discount: '25'
                                    },
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '00',
                                        discount: '30'
                                    },
                                ]
                        mapAvailabilityDays.push(day);
                    });
                    return mapAvailabilityDays;
                } else {
                    throw new Error(ErrorCodes.NO_AVAILABILITY);
                }
            }),
            catchError(error => {
                if(this.router.url.includes('reservations-tab')) {
                    this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση διαθεσιμότητας', 'step2-reservations-tab', reservationId);
                } else if(this.router.url.includes('stores-tab')) {
                    this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση διαθεσιμότητας', 'step2-stores-tab', storeId);
                } else if(this.router.url.includes('profile-tab')) {
                    this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση διαθεσιμότητας', 'step2-profile-tab', [storeId, fromPage]);
                }
                return EMPTY;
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