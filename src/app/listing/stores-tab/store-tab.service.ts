import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of } from "rxjs";
import { delay, tap } from "rxjs/operators";
import { ListingReq } from "src/app/shared/models/listingReq.model";
import { listingStores } from "src/app/shared/models/listingStores.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";

@Injectable({ providedIn: "root" })
export class StoreTabService {

    constructor(
        private appHttpClient: ApplicationHttpClient
    ) {}


    listingStores: listingStores[] = [
        {
            id: 1,
            name: 'Mylos',
            city: 'Αθήνα',
            stars: 5,
            starsCount: 5,
            hasParties: false,
            hasDeals: true,
            attachmentId: 7,
            minimumReservationPrice: 61,
            minimumReservationPersons: 5,
            storeType: 1,
            isOpen: true
        },
        {
            id: 2,
            name: 'Jojo',
            city: 'Αθήνα',
            stars: 2,
            starsCount: 7,
            hasParties: true,
            hasDeals: true,
            attachmentId: 7,
            minimumReservationPrice: 62,
            minimumReservationPersons: 5,
            storeType: 1,
            isOpen: false
        },
        {
            id: 3,
            name: 'Voodoo',
            city: 'Αθήνα',
            stars: 3.5,
            starsCount: 34,
            hasParties: true,
            hasDeals: true,
            attachmentId: 7,
            minimumReservationPrice: 63,
            minimumReservationPersons: 5,
            storeType: 1,
            isOpen: true
        },
        {
            id: 4,
            name: 'Dirty Blonde',
            city: 'Αθήνα',
            stars: 5,
            starsCount: 453,
            hasParties: false,
            hasDeals: false,
            attachmentId: 7,
            minimumReservationPrice: 64,
            minimumReservationPersons: 5,
            storeType: 1,
            isOpen: true
        },
        {
            id: 5,
            name: 'Why Sleep',
            city: 'Αθήνα',
            stars: 5,
            starsCount: 6787,
            hasParties: false,
            hasDeals: true,
            attachmentId: 7,
            minimumReservationPrice: 65,
            minimumReservationPersons: 5,
            storeType: 1,
            isOpen: false
        },
        {
            id: 6,
            name: 'Kolasi',
            city: 'Αθήνα',
            stars: 5,
            starsCount: 123,
            hasParties: true,
            hasDeals: true,
            attachmentId: 7,
            minimumReservationPrice: 66,
            minimumReservationPersons: 5,
            storeType: 1,
            isOpen: true
        }
    ]

    private _listingStores = new BehaviorSubject<listingStores[]>([]);
    private _filteredListingStores = new BehaviorSubject<listingStores[]>([]);

    get listingStoresObs() {
        return this._listingStores.asObservable();
    }

    get filteredListingStoresObs() {
        return this._filteredListingStores.asObservable();
    }

    fetchListingStores(currentDate: string, currentDay: number, type: string): Observable<any> {
        const request: ListingReq = {
            currentDate: currentDate,
            daysOfWeek: currentDay,
            // storeType: type
        }
        // return of(this.listingStores)
        // .pipe(
        //     delay(1000),
        //     tap(stores => {
        //         this._listingStores.next(stores)
        //     })
        // )

        return this.appHttpClient.post(environment.endpoints.listing.storeListing, request)
        .pipe (
            tap(stores =>{
                this._listingStores.next(stores)
            })
        )
    }

    // fetchStore(storeId: number): Observable<Store> {
    //     const store =  this.stores.find(store => store.id === storeId);
    //     return of(store).pipe(
    //         // delay(500),
    //         map(store => {
    //             let storeDetails: Store = store;
    //             return storeDetails;
    //         })
    //     );
    // }

    getFilteredListing(currentDate: string, daysOfWeek: number, type: string, hasDeals: boolean, hasParties: boolean, musicIds: number[], sortBy: number): Observable<listingStores[]> {
        const request: ListingReq = {
            currentDate: currentDate,
            daysOfWeek: daysOfWeek,
            storeType: type,
            hasDeals: hasDeals,
            hasParties: hasParties,
            musicIds: musicIds,
            sortBy: sortBy
        }
        // debugger;

        // return this.appHttpClient.post(environment.endpoints.listing.filteresStoreListing, request)
        // .pipe (
        //     tap(stores =>{
        //         this._filteredListingStores.next(stores)
        //     })
        // )

        return of(this.listingStores)
        .pipe(
            delay(1000)
        );
    }
}