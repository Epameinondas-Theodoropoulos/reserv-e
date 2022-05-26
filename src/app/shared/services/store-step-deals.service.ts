import { Injectable } from "@angular/core";
import { ToastController } from "@ionic/angular";
import { EMPTY, Observable, of, Subject, throwError } from "rxjs";
import { catchError, delay, map, switchMap, take, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { StoreTabService } from "src/app/shared/services/store-tab.service";
import { ErrorCodesEnum, StoreTypeIdEnum } from "src/app/shared/models/enums.model";
import { ErrorService } from "src/app/shared/services/error.service";
import { StoresService } from "src/app/shared/services/stores.service";
import { DealsAvailability } from "../models/Availability.model";
import { BAR_SEATS_INFO_1, BAR_SEATS_INFO_2, StepDealsAvailability, StepDealsAvailabilityRakadika, StorePageStoreMock } from "./mock-data.service";
import { DealStoreSchedule } from "../models/DealStoreSchedule.model";
import { BarReservedSeats } from "../models/BarSeatsInfo.model";
import { Days } from "../models/Days.model";

@Injectable()
export class StoreStepDealsService {

    days: Days[]= [];
    private _storeDealsSchedule = new Subject<DealStoreSchedule>();
    constructor(
        private authService: AuthService,
        private toastCtrl: ToastController,
        private storeTabService: StoreTabService,
        private storesService: StoresService,
        private errorService: ErrorService
    ){

    }

        get storeDealsSchedule() {
            return this._storeDealsSchedule.asObservable();
        }

        fetchPeopleAvailability(storeId: number, dateFrom: Date, persons: number, storeType: number): Observable<DealsAvailability> {
            
            let PeopleAvailability: boolean = Math.floor(Math.random() * 21) > 10 ? true : false;
            // return of(PeopleAvailability).pipe(delay(500));
            return this.authService.userId
            .pipe(
                take(1),
                switchMap((userId: number) => {
                    
                    if(!userId) {
                        return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                    }   
    
                    const request = {
                        storeId,
                        dateFrom,
                        persons,
                        storeType
                    }
                    
                    if(storeType === StoreTypeIdEnum.RAKADIKA) {
                        console.log('Deal Availiability Rakadika: ', StepDealsAvailabilityRakadika);
                        if(!StepDealsAvailabilityRakadika.availability) {
                            StepDealsAvailabilityRakadika.dayTimes = [];
                        }
                        return of(StepDealsAvailabilityRakadika);
                    } else {
                        console.log('Deal Availiability: ', StepDealsAvailability);
                        return of(StepDealsAvailability);
                    }
                    
                    // return this.appHttpClient.post(environment.endpoints.store.availability, request);
                }),
                catchError(error => {
                    this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση διαθεσιμότητας');
                    return EMPTY;
                    // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
                })
                // map((availability: any) => {
                //     console.log('Step-Deals Availability For Spesific Day: ', availability)

                //     // sta rakadika exei sxesi me tin wra gia ta deals. Sta club - mpouzoukia theloume mono tin wra kratisis kai an yparxei xwritikotita
                //     if(storeType === StoreTypeIdEnum.RAKADIKA) {
                //             const newMap = {
                //                 availability,
                //                 dayTimes: [
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '00',
                //                         discount: '5'
                //                     },
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '30',
                //                         discount: '50'
                //                     },
                //                     {
                //                         hours: (Math.floor(Math.random() * 6) + 18).toString(),
                //                         minutes: '00',
                //                         discount: '5'
                //                     },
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
                //                         discount: '0'
                //                     }
                //                 ]
                //             }
                //        return newMap; 
                //     }
                //     return availability;
                // })
            )
        }

    async availabilityToast() {
        const toast = await this.toastCtrl.create({
            message: `Μη διαθέσιμη χωρητικότητα`,
            duration: 3000
        })
        await toast.present();
    }

    async availabilityToastBar() {
        const toast = await this.toastCtrl.create({
            message: `Οι θέσεις μόλις εξαντλήθηκαν`,
            duration: 3000
        })
        await toast.present();
    }

    fetchStoreDealsSchedule(storeId: number, day: Date) {
        this.days = this.storesService.days;
        //dokimi an den exei deals ti ginetai na kanw
        const store = StorePageStoreMock.find(store => store.id === storeId);
        const storeSch = store.weeklySchedule.find(storeSchedule => { 
            return storeSchedule.day.getDate() === day.getDate() && storeSchedule.day.getMonth() === day.getMonth() && storeSchedule.day.getFullYear() === day.getFullYear()
        });
        let barPlacesEnumArr: string[] = [];
        store.barSeats?.barSeatsInfo.forEach(p => {
            barPlacesEnumArr.push(p.name);
          })
        return of(storeSch)
        // return this.storesService.fetchStepStoreDetails(storeId)
        .pipe(
            map(storeSchedule => {
                // let storeSchedule = storeSchedule
                let mapStoreSchedule;
                if(store.storeType === StoreTypeIdEnum.BARS || store.storeType === StoreTypeIdEnum.CLUBS_BARS || store.storeType === StoreTypeIdEnum.LIVESTAGES_BARS) {
                    mapStoreSchedule = {
                        ...storeSchedule,
                        maxPeople: store.maxPeople,
                        barPlacesEnumArr: barPlacesEnumArr,
                        barSeatsInfo: store.barSeats.barSeatsInfo
                    }
                } else {
                    mapStoreSchedule = {
                        ...storeSchedule,
                        maxPeople: store.maxPeople
                    }
                }

                return mapStoreSchedule;
            }),
            tap((storeSchedule: DealStoreSchedule) => {
                console.log(storeSchedule)
                this._storeDealsSchedule.next(storeSchedule);
            }),
            catchError(err => {
                this.errorService.presentFailedAlert('Πρόβλημα στην εύρεση των deals για το μαγαζι', err);
                return of(null);
            })
        )
    }

    fetchBarSeatsInfo(date: Date, storeId: number): Observable<BarReservedSeats> {
        let seats = Math.floor(Math.random() * 10) > 5 ? BAR_SEATS_INFO_1 : BAR_SEATS_INFO_2
        return of(seats).pipe(
            delay(1000)
        );
    }
}

// 29-12-2021
// // The days that do not have deals
// const excludeDays: number[] = (this.days.filter(
//     day => !(store.weeklySchedule.filter(
//     storeSchedule => storeSchedule.deals.length > 0 && storeSchedule.day === dayId).map(storeSchedule =>storeSchedule.day )
//     ).includes(day.id))).map(day => day.id);
// return {storeWithTimesSchedule: storeWithTimesSchedule,  excludeDays: excludeDays};

//insert all the days that do not have deals
// const excludeDays: number[] = (this.days.filter(
//     day => !(store.weeklySchedule.filter(
//     storeSchedule => storeSchedule.deals.length > 0).map(storeSchedule =>storeSchedule.day )
//     ).includes(day.id))).map(day => day.id);