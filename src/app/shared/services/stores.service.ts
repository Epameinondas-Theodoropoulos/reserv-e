import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of } from "rxjs";
import { catchError, delay, map, tap } from "rxjs/operators";
import { Store } from "../models/store.model";
import { RRule } from 'rrule';
import { ApplicationHttpClient } from "./base-data.service";
import { environment } from "src/environments/environment";
import { ListingStore } from "../models/ListingStore.model";
import { ALREADY_RESERVATION, StorePageStoreMock, USER_FAVOURITE_ALREADY } from "./mock-data.service";
import { ErrorService } from "./error.service";
import { Days } from "../models/Days.model";
import { NumberSymbol } from "@angular/common";
import { TranslateService } from "@ngx-translate/core";

@Injectable({ providedIn: "root" })
export class StoresService {

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private errorService: ErrorService,
        private translate: TranslateService
    ) {}

    days: Days[] = [
        {id: 0, value: this.translate.instant('GENERAL.WEEKDAYS.SUNDAY'), rruleDay: RRule.SU},
        {id: 1, value: this.translate.instant('GENERAL.WEEKDAYS.MONDAY'), rruleDay: RRule.MO},
        {id: 2, value: this.translate.instant('GENERAL.WEEKDAYS.TUESDAY'), rruleDay: RRule.TU},
        {id: 3, value: this.translate.instant('GENERAL.WEEKDAYS.WEDNESDAY'), rruleDay: RRule.WE},
        {id: 4, value: this.translate.instant('GENERAL.WEEKDAYS.THURSDAY'), rruleDay: RRule.TH},
        {id: 5, value: this.translate.instant('GENERAL.WEEKDAYS.SATURDAY'), rruleDay: RRule.FR},
        {id: 6, value: this.translate.instant('GENERAL.WEEKDAYS.SUNDAY'), rruleDay: RRule.SA}
    ]; 

    private _stores = new BehaviorSubject<Store[]>([]);


    get storesObs() {
        return this._stores.asObservable();
    }

    fetchStore(storeId: number): Observable<ListingStore> {

        //epistrefei apo simera kai gia tiw epomenew 6 imeres. Opote gia 7 imeres sinolika
    
        // return this.authService.userId
        // .pipe(
        //     take(1),
        //     switchMap((userId: number) => {
        //         // 
        //         if(!userId) {
        //             // 
        //             return throwError(ErrorCodesEnum.OPTIONAL_AUTHORISATION);
        //         }   
        //         return this.appHttpClient.get(environment.endpoints.listing.storeListing + '/' + storeId);
        //     }),
        //     map((store: any) => {
        //         console.log(store)
                    //  
        //             // den epistrefei swsta ta deals maxPeople & price den yparxoun
        //         
        //         let storeDetails: ListingStore = store;
        //         return storeDetails;
        //     })
        // )
        const store =  StorePageStoreMock.find(store => store.id === storeId);
        return of(store).pipe(
            delay(500),
            map(store => {
                // 
                let storeDetails: ListingStore = store;
                return storeDetails;
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση των πληροφοριών');
                return of(null);
            })
        );
    }

    fetchStepStoreDetails(storeId: NumberSymbol, dateFrom: Date, dateTo: Date): Observable<ListingStore> {
        const store = StorePageStoreMock.find(store => store.id === storeId);
        return of(store)
        .pipe(
            delay(500),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση των πληροφοριών');
                return of(null);
            })
        )
    }

    fetchAlreadyReservation(storeId: number): Observable<any> {
        return of(ALREADY_RESERVATION)
        .pipe(
            delay(500),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση των πληροφοριών');
                return of(null);
            })
        )
    }

    fetchUserFavourite(storeId: number): Observable<any> {
        return of(USER_FAVOURITE_ALREADY)
        .pipe(
            delay(500),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση των πληροφοριών');
                return of(null);
            })
        )
    }

    fetchMenuTourImages(storeId: number, show: string) {
        return of([
            'https://swiperjs.com/demos/images/nature-1.jpg',
            'https://swiperjs.com/demos/images/nature-2.jpg',
            'https://swiperjs.com/demos/images/nature-3.jpg',
            'https://swiperjs.com/demos/images/nature-4.jpg',
            'https://swiperjs.com/demos/images/nature-5.jpg',
            'https://swiperjs.com/demos/images/nature-6.jpg',
            'https://swiperjs.com/demos/images/nature-7.jpg',
            'https://swiperjs.com/demos/images/nature-8.jpg',
            'https://swiperjs.com/demos/images/nature-9.jpg',
        ]).pipe(delay(1000));
    }

}