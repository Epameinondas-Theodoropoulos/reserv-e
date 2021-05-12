import { HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of, throwError } from "rxjs";
import { delay, switchMap, take, tap } from "rxjs/operators";
import { AuthModalService } from "src/app/auth-modal/auth-modal.service";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodes } from "src/app/shared/models/enums.model";
import { ListingReq } from "src/app/shared/models/listingReq.model";
import { ListingStores } from "src/app/shared/models/listingStores.model";
import { RecentReservations } from "src/app/shared/models/RecentReservations.model";
import { ApplicationHttpClient, IRequestOptions } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";

@Injectable({ providedIn: "root" })
export class StoreTabService {

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService
    ) {}


    listingStores: ListingStores[] = [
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

    private _listingStores = new BehaviorSubject<ListingStores[]>([]);
    private _filteredListingStores = new BehaviorSubject<ListingStores[]>([]);
    private _recentReservations = new BehaviorSubject<RecentReservations[]>([]);

    get listingStoresObs() {
        return this._listingStores.asObservable();
    }

    get filteredListingStoresObs() {
        return this._filteredListingStores.asObservable();
    }

    get recentReservationsObs() {
        return this._recentReservations.asObservable();
    }

    fetchListingStores(currentDate: string, currentDay: number, type: string): Observable<any> {
        const request: ListingReq = {
            currentDate: currentDate,
            daysOfWeek: currentDay,
            // storeType: type
        }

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

    getFilteredListing(currentDate: string, daysOfWeek: number, type: string, hasDeals: boolean, hasParties: boolean, musicIds: number[], sortBy: number): Observable<ListingStores[]> {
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

    fetchRecentReservations(): Observable<any> {

        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                debugger;
                if(!userId) {
                    // debugger;
                    return throwError(ErrorCodes.OPTIONAL_AUTHORISATION);
                }   
                return this.appHttpClient.get(environment.endpoints.listing.recentReservations);
                // return of(this.mockRecentReservations);
            }),
            tap(recentReservations =>{
                // debugger;
                this._recentReservations.next(recentReservations);
            })
        )

    }

    mockRecentReservations: RecentReservations[] = [
        {
            id: 1,
            attachmentId: 7,
            name: 'Mylos'
        },        
        {
            id: 1,
            attachmentId: 8,
            name: 'Voodoo'
        },
        {
            id: 1,
            attachmentId: 9,
            name: 'Boutique'
        },
    ]
}