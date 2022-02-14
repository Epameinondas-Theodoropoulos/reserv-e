import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of } from "rxjs";
import { catchError, delay, map, tap } from "rxjs/operators";
import { Store } from "../models/store.model";
import RRule, { Weekday } from 'rrule';
import { ApplicationHttpClient } from "./base-data.service";
import { environment } from "src/environments/environment";
import { ListingStore } from "../models/ListingStore.model";
import { StorePageStoreMock } from "./mock-data.service";
import { ErrorService } from "./error.service";
import { Days } from "../models/Days.model";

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

    fetchStepStoreDetails(storeId: number) {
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

}