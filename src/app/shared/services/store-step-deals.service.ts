import { Injectable } from "@angular/core";
import { ToastController } from "@ionic/angular";
import { EMPTY, Observable, of, Subject, throwError } from "rxjs";
import { catchError, delay, map, switchMap, take, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { StoreTabService } from "src/app/generic-tabs/stores-tab/store-tab.service";
import { ErrorCodes, StoreTypeIdEnum } from "src/app/shared/models/enums.model";
import { ListingSchedule } from "src/app/shared/models/ListingSchedule.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { ErrorService } from "src/app/shared/services/error.service";
import { Days, StoresService } from "src/app/shared/services/stores.service";
import { environment } from "src/environments/environment";

@Injectable()
export class StoreStepDealsService {

    days: Days[]= [];
    private _storeDealsSchedule = new Subject<{storeWithTimesSchedule: ListingSchedule,  excludeDays: number[]}>();
    constructor(
        private authService: AuthService,
        private appHttpClient: ApplicationHttpClient,
        private toastCtrl: ToastController,
        private storeTabService: StoreTabService,
        private storesService: StoresService,
        private errorService: ErrorService
    ){

    }

        get storeDealsSchedule() {
            return this._storeDealsSchedule.asObservable();
        }

        fetchPeopleAvailability(storeId: number, dateFrom: Date, persons: number, storeType: number): Observable<any> {
            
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
                        persons,
                        storeType
                    }
                    
                    return this.appHttpClient.post(environment.endpoints.store.availability, request);
                }),
                // take(1),
                map((availability: any) => {
                    console.log('Step-Deals Availability: ', availability)

                    if(storeType === StoreTypeIdEnum.rakadika) {
                            const newMap = {
                                availability,
                                dayTimes: [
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
                       return newMap; 
                    }
                    return availability;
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

        fetchStoreDealsSchedule(storeId: number, dayId: number) {
            this.days = this.storesService.days;
            //dokimi an den exei deals ti ginetai na kanw
            debugger;
            return this.storeTabService.fetchStepStoreDetails(storeId)
            .pipe(
                map(store => {
                    const storeWithTimesSchedule: ListingSchedule = store.weeklySchedule.find(storeSchedule => storeSchedule.day === dayId);
                    debugger;
                                // The days that do not have deals
                    const excludeDays: number[] = (this.days.filter(
                        day => !(store.weeklySchedule.filter(
                        storeSchedule => storeSchedule.deals.length > 0 && storeSchedule.day === dayId).map(storeSchedule =>storeSchedule.day )
                        ).includes(day.id))).map(day => day.id);
                    return {storeWithTimesSchedule: storeWithTimesSchedule,  excludeDays: excludeDays};
                }),
                tap((storeDealsSchedule: {storeWithTimesSchedule: ListingSchedule,  excludeDays: number[]}) => {
                    
                    this._storeDealsSchedule.next(storeDealsSchedule);
                }),
                catchError(err => {
                    this.errorService.presentFailedAlert('Fetch Store Deals Schedule Error', err);
                    return EMPTY;
                })
            )
        }
}

//insert all the days that do not have deals
// const excludeDays: number[] = (this.days.filter(
//     day => !(store.weeklySchedule.filter(
//     storeSchedule => storeSchedule.deals.length > 0).map(storeSchedule =>storeSchedule.day )
//     ).includes(day.id))).map(day => day.id);