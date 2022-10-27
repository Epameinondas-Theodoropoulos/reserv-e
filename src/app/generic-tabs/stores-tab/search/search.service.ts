import { Inject, Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of, throwError } from "rxjs";
import { catchError, delay, map, switchMap, take, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodesEnum, StoreTypeIdEnum } from "src/app/shared/models/enums.model";
import { ListingStores } from "src/app/shared/models/listingStores.model";
import { RecentSearch } from "src/app/shared/models/recentSearch.model";
import { ApplicationHttpClient, IRequestOptions } from "src/app/shared/services/base-data.service";
import { RECENT_SEARCH, SearchListingStores } from "src/app/shared/services/mock-data.service";
import { StoresService } from "src/app/shared/services/stores.service";
import { environment } from "src/environments/environment";
import * as _ from 'lodash';

@Injectable()
export class SearchService {
    private _recentSearches = new BehaviorSubject<RecentSearch[]>([]);

    constructor(private storesService: StoresService, private appHttpClient: ApplicationHttpClient, private authService: AuthService) {}

    get recentSearchesObs() {
        return this._recentSearches.asObservable();
    }

      //thelw pliroforia idia me aytun pou einai sto listing.
    searchWithLetters(letters: string, storetype: StoreTypeIdEnum): Observable<ListingStores[]> {
        const request = {
            storeType: storetype,
            letters: letters
        }
        // return this.appHttpClient.post(environment.endpoints.search.searchWithLetters, request)
        return of(SearchListingStores)
        .pipe(
            // delay(1000),
            map((stores: ListingStores[]) => {
                const storeData: ListingStores[] = stores.filter(function (store) {
                    if(store.name.toLowerCase().includes(letters.toLowerCase()) && this.count < 4 && store.storeType === storetype) {
                        this.count++;
                        return true;
                    }
                    return false;
                }, {count: 0} );
                return storeData;
            }),
            catchError(error => {
                return of([]);
            })
        );
    }

    searchAllStores(value: string, type: StoreTypeIdEnum, page_number: number, page_limit: number,): Observable<ListingStores[]> {
        // return this.appHttpClient.get(environment.endpoints.search.searchAllStores);
        return of(SearchListingStores).pipe(
            delay(1000),
            map((stores: ListingStores[]) => {
                const storeData: ListingStores[] = stores.filter( (store) => {
                    
                    if(store.name.toLowerCase().includes(value.toLowerCase()) && store.storeType === type) {
                        return true;
                    }
                    return false;
                });

                let S = storeData;
        
                let start = page_number === 1 ? 0 : ((page_number - 1) * page_limit)
                let Search;
                if (S.length >= page_number * page_limit) {
                    Search = S.slice(start , (page_number * page_limit));
                } else if(S.length < page_number * page_limit) {
                    Search = S.slice(start-1 < 0 ? 0 : start-1 , S.length-1);
                } else {
                    Search = [];
                }
                return Search;
            }),
            catchError(error => {
                return of([]);
            })
        );
    }

    recentSearch(): Observable<RecentSearch[]> {

        return this.authService.userId
        .pipe(
            take(1),
            switchMap(userId => {
                if(!userId) {
                    
                    return throwError(ErrorCodesEnum.OPTIONAL_AUTHORISATION); //an den einai authnticated den fernei ta results
                }
                // return this.appHttpClient.get(environment.endpoints.search.searchresults);
                return of(RECENT_SEARCH)
            }),
            // map((recentSearches: RecentSearch[]) => {
            //     let searches: RecentSearch[] = [];
            //     recentSearches.forEach(item => {
            //         searches.push({
            //             id: item.id,
            //             searchtext: item.searchtext
            //         })
            //     });
            //     return searches;
            // }),
            tap((recentSearches: RecentSearch[]) => {
                this._recentSearches.next(recentSearches);
            }),
            catchError(error => {
                this._recentSearches.next([]);
                return [];
            })
        )
    }

    setRecentSearch(recentSearch: string): Observable<RecentSearch> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap(userId => {
                if(!userId) {
                    
                    return throwError(ErrorCodesEnum.OPTIONAL_AUTHORISATION);
                }
                const request = {
                    searchtext: recentSearch
                }

                let RS = _.cloneDeep(RECENT_SEARCH);
                let length = RS.length;
                RS.pop()
                RS.unshift({id: length + 1, searchtext: recentSearch});
                return of(RS[0]);
                // return this.appHttpClient.post(environment.endpoints.search.searchresults, request);
            }),
            map((recentSearch: any) => {
                let search: RecentSearch = {
                        id: recentSearch.id,
                        searchtext: recentSearch.searchtext,
                    
                };
                return search;
            }),
            tap(recentSearch => {
                let newRecentSearches = this._recentSearches.getValue();
                newRecentSearches.pop();
                newRecentSearches.unshift(recentSearch);
                this._recentSearches.next(newRecentSearches);
            }),
            catchError(error => {
                return of(null);
            })
        )
    }
}