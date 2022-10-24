import { Injectable, Renderer2 } from "@angular/core";
import { ToastController } from "@ionic/angular";
import { Observable, of, throwError, EMPTY } from "rxjs";
import { catchError, debounceTime, delay, distinctUntilChanged, map, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodesEnum } from "src/app/shared/models/enums.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";
import * as moment from 'moment';
import { Availability } from "../models/Availability.model";
import { ErrorService } from "./error.service";
import { ActivatedRoute, Router } from "@angular/router";
import { BAR_SEATS_INFO_1, BAR_SEATS_INFO_2, FLOOR_PLAN_INFO_1, FLOOR_PLAN_INFO_2, StorePageStoreMock } from "./mock-data.service";
import { SVGTEST } from "./Files.service";
import { FloorPlanInfo } from "../models/FloorPlanInfo.model";
import { BarReservedSeats } from "../models/BarSeatsInfo.model";
import { MonthViewDay } from "calendar-utils";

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

    getImage(): Observable<string> {
        return this.authService.image;
    }

    getUserId(): Observable<number> {
        return this.authService.userId;
    }

    fetchPeopleAvailability(storeId: number, dateFrom: Date, dateTo: Date, people: number, reservationDay: MonthViewDay<any>, storeType?: number, reservationId?: number, fromPage?: string): Observable<Availability[]> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                // frn yparxei sto backend to bar
                if(storeType === 4) {
                    storeType = 1
                }

                const request = {
                    storeId,
                    dateFrom,
                    dateTo,
                    people,
                    storeType,
                };
                // otan einai apo reservation ara sto edit, tha prepei i imera pou exei kanei tin kratisi na epistrefei diathesimo sthn arxi sigoura mias kai tha kanei 
                // epexergasia thn kratisi pou exei idi kanei
                return of([]);
                // return this.appHttpClient.post(environment.endpoints.store.availabilityAll, request);
            }),
            map((availabilityDays: any) => {

                let mapAvailabilityDays: Availability[] = [];

                // if(availabilityDays && availabilityDays.length > 0 ) {
                //     availabilityDays.forEach(day => {
                //         // const dayAvailability = this.getUtcOffset(new Date('2022-2-28'));
                //         const dayAvailability = new Date('2022-2-28');
                //         day.date = dayAvailability;
                //         day.availability = Math.floor(Math.random() * 21) > 5 ? true : false;
    
                //         day.dayTimes = [
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '00',
                //                         discount: '5'
                //                     },
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '30',
                //                         discount: '10'
                //                     },
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '00',
                //                         discount: '15'
                //                     },
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '00',
                //                         discount: '20'
                //                     },
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '30',
                //                         discount: '25'
                //                     },
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '00',
                //                         discount: '30'
                //                     },
                //                 ]
                //         mapAvailabilityDays.push(day);
                //     });
                //     if(reservationId) {
                //         const rDate = reservationDay.date;
                //         const rMonth = rDate.getMonth();
                //         const rDay = rDate.getDate();
                //         const rYear = rDate.getFullYear();
                //         mapAvailabilityDays.forEach(m => {
                //             if(m.date.getTime() === reservationDay.date.getTime()) {
                //                 m.availability = true;
                //                 m.dayTimes = [
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '00',
                //                         discount: '5'
                //                     },
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '30',
                //                         discount: '10'
                //                     },
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '00',
                //                         discount: '15'
                //                     },
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '00',
                //                         discount: '20'
                //                     },
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '30',
                //                         discount: '25'
                //                     },
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '00',
                //                         discount: '30'
                //                     },
                //                     {
                //                         hours: '0',
                //                         minutes: '00',
                //                         discount: '30'
                //                     },
                //                     {
                //                         hours: '0',
                //                         minutes: '30',
                //                         discount: '30'
                //                     },
                //                 ]
                //             }
                //         })
                //     }
                //     return mapAvailabilityDays;
                // } 
                // else 
                {
                    // Oi imeres pou den yparxoun sto weeklyschedule me to mock pou exw edw tha fainontai giati einai karfwto se sygkrkimenes imerominies.
                    // kanonika tha sou gyrnaei to availability analoga tis imerominies pou einai anoixto to magazi
                    const store = StorePageStoreMock.find(store => store.id === storeId);
                      store.weeklySchedule.forEach((schedule) => {
                        if(schedule.day.getDate() >= dateFrom.getDate() && schedule.day.getMonth() === dateFrom.getMonth() || schedule.day.getMonth() > dateFrom.getMonth()) {
                            let av: Availability = {
                                availability: false,
                                date: new Date(),
                                dayTimes: [],
                                // isOpen: true
                            };
    
                            // const dayAvailability = this.getUtcOffset(new Date('2022-2-'+i));
                            let monthNumber: number = schedule.day.getMonth()+1
                            const dayAvailability = new Date('2022-'+ monthNumber +'-'+schedule.day.getDate());
                            av.date = dayAvailability;
                            const availability = Math.floor(Math.random() * 21) > 5 ? true : false;
                            av.availability = availability;
        
                            if(!availability) {
                                av.dayTimes = [];
                            } else {
                                av.dayTimes = [
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '00',
                                        discount: '5',
                                        after: false
                                    },
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '30',
                                        discount: '10',
                                        after: false
                                    },
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '00',
                                        discount: '15',
                                        after: false
                                    },
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '00',
                                        discount: '20',
                                        after: false
                                    },
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '30',
                                        discount: '25',
                                        after: false
                                    },
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '00',
                                        discount: '30',
                                        after: false
                                    },
                                    {
                                        hours: '0',
                                        minutes: '00',
                                        discount: '30',
                                        after: false
                                    },
                                    {
                                        hours: '0',
                                        minutes: '30',
                                        discount: '30',
                                        after: false
                                    },
                                    {
                                        hours: '21',
                                        minutes: '30',
                                        discount: '30',
                                        after: false
                                    },
                                ]
                            }
                            mapAvailabilityDays.push(av);
                        }
                      })
                    /*for(let i = 9; i<31; i++) {
                        let av: Availability = {
                            availability: false,
                            date: new Date(),
                            dayTimes: [],
                            isOpen: true
                        };

                        // const dayAvailability = this.getUtcOffset(new Date('2022-2-'+i));
                        const dayAvailability = new Date('2022-3-'+i);
                        av.date = dayAvailability;
                        const availability = Math.floor(Math.random() * 21) > 5 ? true : false;
                        av.availability = availability;
    
                        if(!availability) {
                            av.dayTimes = [];
                        } else {
                            av.dayTimes = [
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
                                {
                                    hours: '0',
                                    minutes: '00',
                                    discount: '30'
                                },
                                {
                                    hours: '0',
                                    minutes: '30',
                                    discount: '30'
                                },
                                {
                                    hours: '21',
                                    minutes: '30',
                                    discount: '30'
                                },
                            ]
                        }
                        mapAvailabilityDays.push(av);
                    } 
                    */
                    console.log('mapAvailabilityDays: ', mapAvailabilityDays);
                    

                    if(reservationId) {
                        const rDate = reservationDay.date;
                        const rMonth = rDate.getMonth();
                        const rDay = rDate.getDate();
                        const rYear = rDate.getFullYear();
                        mapAvailabilityDays.forEach(m => {
                            if(m.date.getTime() === reservationDay.date.getTime()) {
                                m.availability = true;
                                m.dayTimes = [
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '00',
                                        discount: '5',
                                        after: false
                                    },
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '30',
                                        discount: '10',
                                        after: false
                                    },
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '00',
                                        discount: '15',
                                        after: false
                                    },
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '00',
                                        discount: '20',
                                        after: false
                                    },
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '30',
                                        discount: '25',
                                        after: false
                                    },
                                    {
                                        hours: (Math.floor(Math.random() * 6) + 18).toString(),
                                        minutes: '00',
                                        discount: '30',
                                        after: false
                                    },
                                    {
                                        hours: '0',
                                        minutes: '00',
                                        discount: '30',
                                        after: false
                                    },
                                    {
                                        hours: '0',
                                        minutes: '30',
                                        discount: '30',
                                        after: false
                                    },
                                    {
                                        hours: '21',
                                        minutes: '30',
                                        discount: '30',
                                        after: false
                                    },
                                ]
                            }
                        })
                    }
                    return mapAvailabilityDays;
                    // throw new Error(ErrorCodesEnum.NO_AVAILABILITY); prosorina off giati den douleuei to apo panw endpoint
                }
            }),
            delay(1500),
            catchError(error => {
                console.log(error)
                if(this.router.url.includes('reservations-tab')) {
                    this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση διαθεσιμότητας', 'step2-reservations-tab', reservationId);
                } else if(this.router.url.includes('stores-tab')) {
                    this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση διαθεσιμότητας', 'step2-stores-tab', storeId);
                } else if(this.router.url.includes('profile-tab')) {
                    this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση διαθεσιμότητας', 'step2-profile-tab', [storeId, fromPage]);
                }else if(this.router.url.includes('notifications-tab')) {
                    this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση διαθεσιμότητας', 'step2-notifications-tab', storeId);
                }
                return EMPTY;
            })
        )
    }

    getUtcOffset(date: Date): Date {
        return moment(date).add(moment(date).utcOffset(),'minutes').toDate();
    }

    async availabilityToast(): Promise<void> {
        const toast = await this.toastCtrl.create({
          message: `Μη διαθέσιμη χωρητικότητα`,
          duration: 1000
        })
        await toast.present();
    }

    async maxSeatsToast(maxSeats: number): Promise<void> {
        const toast = await this.toastCtrl.create({
          message: `Μπορείς να επιλέξεις μόνο ` + maxSeats + ` θέσεις`,
          duration: 1000
        })
        await toast.present();
    }

    fetchStorePlanInfo(date: Date, storeId: number): Observable<FloorPlanInfo> {
        let n = Math.floor(Math.random() * 10) + 1;
        if( n < 5) {
            console.log('### Fetched Floor Plan 1 for: ', date.toString(), ' ###');
        } else {
            console.log('### Fetched Floor Plan 2 for: ', date.toString(), ' ###');
        }
        let plan = n < 5 ? FLOOR_PLAN_INFO_1 : FLOOR_PLAN_INFO_2;
        return of(FLOOR_PLAN_INFO_1).pipe(
            delay(1000)
        );
    }

    fetchBarSeatsInfo(date: Date, storeId: number): Observable<BarReservedSeats> {
        let n = Math.floor(Math.random() * 10) + 1;
        if (n<5) {
            console.log('### Fetched Bar Seats 1 for: ', date.toString(), ' ###');
        } else {
            console.log('### Fetched Bar Seats 2 for: ', date.toString(), ' ###');
        }

        let seats = n < 5 ? BAR_SEATS_INFO_1 : BAR_SEATS_INFO_2
        return of(seats).pipe(
            delay(500)
        );
    }
}