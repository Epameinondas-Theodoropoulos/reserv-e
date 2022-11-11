import { HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { BehaviorSubject, EMPTY, Observable, of, Subject, throwError } from "rxjs";
import { catchError, delay, map, switchMap, take, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodesEnum, StoreTypeIdEnum } from "src/app/shared/models/enums.model";
import { ListingReq } from "src/app/shared/models/listingReq.model";
import { ListingStores } from "src/app/shared/models/listingStores.model";
import { RecentReservations } from "src/app/shared/models/RecentReservations.model";
import { ApplicationHttpClient, IRequestOptions } from "src/app/shared/services/base-data.service";
import { ErrorService } from "src/app/shared/services/error.service";
import { FilteredStores, mockRecentReservations, StorePageStoreMock, storesTabStores } from "src/app/shared/services/mock-data.service";
import { SharedDataService } from "src/app/shared/services/shared-data.service";
import { environment } from "src/environments/environment";
import * as _ from 'lodash';

@Injectable({ providedIn: "root" })
export class StoreTabService {

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService,
        private sharedDataService: SharedDataService
    ) {}

    private _listingStores = new Subject<ListingStores[]>();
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

    updateListingStores(listingStores: ListingStores[]) {
        this._listingStores.next(listingStores);
    }

    fetchListingStores(currentDate: string, currentDay: number, type: StoreTypeIdEnum, cityId: number, page_number: number, page_limit: number): Observable<ListingStores[]> {
        const request: ListingReq = {
            currentDate: currentDate,
            storeType: type,
            cityId: cityId
        }

        const requestTest: ListingReq = {
            currentDate: "2022-04-18",
            storeType: 1,
            sortBy: 2
        }

        let S: ListingStores[];
        if(type === StoreTypeIdEnum.CLUBS || type === StoreTypeIdEnum.CLUBS_BARS) {
            let s = storesTabStores.filter(s => s.storeType === StoreTypeIdEnum.CLUBS || s.storeType === StoreTypeIdEnum.CLUBS_BARS);
            S = _.cloneDeep(s);
            // this._listingStores.next(s);
        } else if(type === StoreTypeIdEnum.RAKADIKA) {
            let s = storesTabStores.filter(s => s.storeType === StoreTypeIdEnum.RAKADIKA);
            S = _.cloneDeep(s);
            // this._listingStores.next(s);
        } else if(type === StoreTypeIdEnum.LIVESTAGES) {
            let s = storesTabStores.filter(s => s.storeType === StoreTypeIdEnum.LIVESTAGES);
            S = _.cloneDeep(s);
            // this._listingStores.next(s);
        } else if(type === StoreTypeIdEnum.BARS) {
            let s = storesTabStores.filter(s => s.storeType === StoreTypeIdEnum.BARS || s.storeType === StoreTypeIdEnum.BAR_CLUBS || s.storeType === StoreTypeIdEnum.BAR_RAKADIKA);
            S = _.cloneDeep(s);
            // this._listingStores.next(s);
        }
        let start = page_number === 1 ? 0 : ((page_number - 1) * page_limit)
        let STORES;
        if (S.length >= page_number * page_limit) {
            STORES = S.slice(start , (page_number * page_limit));
        } else if((S.length < page_number * page_limit) && page_number === 1) {
            STORES = S;
        } else {
            STORES = [];
        }
        return of(STORES)
        // return this.appHttpClient.post(environment.endpoints.listing.storeListing, request)
        // return this.appHttpClient.post2('https://reserve-backend-app.herokuapp.com/api/listing/storeListing', requestTest)
        .pipe (
            tap((stores: ListingStores[]) => {
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση μαγαζιών');
                return of([]);
                
                // return of(null);
                // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
            })
        );
    }

    getFilteredListing(currentDate: string, daysOfWeek: number, type: number, hasDeals: boolean, hasParties: boolean, musicIds: number[], sortBy: number, cityId: number): Observable<ListingStores[]> {
        const request: ListingReq = {
            currentDate: currentDate,
            cityId: cityId,
            storeType: type,
            hasDeals: hasDeals,
            hasParties: hasParties,
            musicIds: musicIds,
            sortBy: sortBy
        }
        

        // return this.appHttpClient.post<ListingStores[]>(environment.endpoints.listing.storeListing, request)
        // .pipe (
        //     tap(stores =>{
                
        //         this._filteredListingStores.next(stores)
        //     })
        // );

        return of(FilteredStores)
        .pipe(
            delay(1000)
        );
    }

    fetchRecentReservations(storeType: StoreTypeIdEnum): Observable<any> {

        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                if(!userId) {
                    return throwError(ErrorCodesEnum.OPTIONAL_AUTHORISATION);
                }   
                const request = {
                    storeType
                }
                const params: HttpParams = this.appHttpClient.transformParams(request);
                const options: IRequestOptions = {
                    params: params
                }
                
                return of(mockRecentReservations);
                // return this.appHttpClient.get(environment.endpoints.listing.recentReservations, options); //returns the last 8 reservations
            }),
            // map((reservations: any) => {
            //     let mapReservations = [];

            //     // the last 8 reservations only
            //     for(let i = 0; i < reservations.length;  i++) {
            //         if(i < 8) {
            //             const newWishDate = this.sharedDataService.getUtcOffset(new Date(reservations[i].wishDate))
            //             reservations[i].wishDate = newWishDate;
                        
            //             mapReservations.push(reservations[i]);
            //         }
            //     } 

            //     return mapReservations;
            // }),
            tap((recentReservations: RecentReservations[]) => {
                if (storeType === StoreTypeIdEnum.CLUBS) {
                    this._recentReservations.next(recentReservations);
                } else {
                    this._recentReservations.next([]);
                }
                
            }),
            catchError(error => {
                if(!(error === ErrorCodesEnum.OPTIONAL_AUTHORISATION)) {
                    this.errorService.generalFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση των πρόσφατων κρατήσεων');
                }
                return of(undefined);
               
                // return of(null);
                // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
            })
        )

    }

    setFavouriteStore(storeId: number, favouriteflag: boolean): Observable<any> {
        const request = {
            storeId: storeId
        }

        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                } 
                 return of(true);
                // if(!favouriteflag) {
                //     return this.appHttpClient.post(environment.endpoints.storeProfile.setFavourite, request);
                // }
                
                // return this.appHttpClient.delete(environment.endpoints.storeProfile.setFavourite + '/' + storeId);
            })
        )
    
    }

    deleteFavouriteStore(storeId: number, favouriteflag: boolean): Observable<any> {
        const request = {
            storeId: storeId
        }

        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                } 
                 return of(false);
                
                // return this.appHttpClient.delete(environment.endpoints.storeProfile.setFavourite + '/' + storeId);
            })
        )
    
    }

    // getFavouriteStore(storeId: number): Observable<any> {
    //     const request = {
    //         storeId: storeId
    //     }
    //     return this.authService.userId
    //     .pipe(
    //         take(1),
    //         switchMap((userId: number) => {
    //             
    //             if(!userId) {
    //                 return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
    //             }   
    //             return this.appHttpClient.get(environment.endpoints.store.favourite, request);
    //         })
    //     )

    // }
}