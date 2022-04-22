import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of } from "rxjs";
import { catchError, delay, map, tap } from "rxjs/operators";
import { Store } from "../models/store.model";
import RRule, { Weekday } from 'rrule';
import { ApplicationHttpClient } from "./base-data.service";
import { environment } from "src/environments/environment";
import { ListingStore } from "../models/ListingStore.model";
import { ALREADY_RESERVATION, StorePageStoreMock, USER_FAVOURITE_ALREADY } from "./mock-data.service";
import { ErrorService } from "./error.service";
import { Days } from "../models/Days.model";
import { NumberSymbol } from "@angular/common";

@Injectable({ providedIn: "root" })
export class StoresService {

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private errorService: ErrorService
    ) {}

    days: Days[] = [
        {id: 0, value: 'Κυριακή',rruleDay: RRule.SU},
        {id: 1, value:'Δευτέρα', rruleDay: RRule.MO},
        {id: 2, value:'Τρίτη', rruleDay: RRule.TU},
        {id: 3, value:'Τετάρτη', rruleDay: RRule.WE},
        {id: 4, value:'Πέμπτη', rruleDay: RRule.TH},
        {id: 5, value:'Παρασκευή', rruleDay: RRule.FR},
        {id: 6, value:'Σάββατο', rruleDay: RRule.SA},
        
      ]; 

    private _stores = new BehaviorSubject<Store[]>([]);


    get storesObs() {
        return this._stores.asObservable();
    }

    getIcon(attachmentId: number) {
        return this.appHttpClient.getAttachments(environment.endpoints.listing.attachment + '/' + attachmentId);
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