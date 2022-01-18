import { Inject, Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of, throwError } from "rxjs";
import { delay, map, switchMap, take, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodesEnum, StoreTypeIdEnum } from "src/app/shared/models/enums.model";
import { ListingStores } from "src/app/shared/models/listingStores.model";
import { RecentSearch } from "src/app/shared/models/recentSearch.model";
import { ApplicationHttpClient, IRequestOptions } from "src/app/shared/services/base-data.service";
import { SearchListingStores } from "src/app/shared/services/mock-data.service";
import { StoresService } from "src/app/shared/services/stores.service";
import { environment } from "src/environments/environment";

@Injectable()
export class SearchService {
    // recentSearches: RecentSearch[] = [
    //     {
    //       id: 1,
    //       searchtext: 'Mylos'  
    //     },
    //     {
    //         id: 1,
    //         searchtext: 'Αιγαλερακι'  
    //       },
    //       {
    //         id: 1,
    //         searchtext: 'Voodoo'  
    //       },
    //       {
    //         id: 1,
    //         searchtext: 'Δεκαράκι'  
    //       },
    //       {
    //         id: 1,
    //         searchtext: 'Καφενες'  
    //       }
    // ]
    private _recentSearches = new BehaviorSubject<RecentSearch[]>([]);

    constructor(private storesService: StoresService, private appHttpClient: ApplicationHttpClient, private authService: AuthService) {}



    get recentSearchesObs() {
        return this._recentSearches.asObservable();
      }

      //thelw pliroforia idia me aytun pou einai sto listing.
    searchWithLetters(letters: string, storetype: string): Observable<ListingStores[]> {
        const request = {
            storeType: storetype,
            letters: letters
        }
        // return this.appHttpClient.post(environment.endpoints.search.searchWithLetters, request)
        return of(SearchListingStores).pipe(
            delay(1000),
            map((stores: ListingStores[]) => {
                const storeData: ListingStores[] = stores.filter(function (store) {
                    if(store.name.toLowerCase().includes(letters.toLowerCase()) && this.count < 4 && store.storeType === StoreTypeIdEnum[storetype]) {
                        this.count++;
                        return true;
                    }
                    return false;
                }, {count: 0} );
                return storeData;
            })
        );
    }

    searchAllStores(value: string, type: string): Observable<ListingStores[]> {
        
        // return this.appHttpClient.get(environment.endpoints.search.searchAllStores);
        return of(SearchListingStores).pipe(
            delay(1000),
            map((stores: ListingStores[]) => {
                const storeData: ListingStores[] = stores.filter( (store) => {
                    if(store.name.toLowerCase().includes(value.toLowerCase()) && store.storeType === StoreTypeIdEnum['clubs']) {
                        return true;
                    }
                    return false;
                });
                return storeData;
            })
        );
    }

    recentSearch() {

        return this.authService.userId
        .pipe(
            take(1),
            switchMap(userId => {
                if(!userId) {
                    
                    return throwError(ErrorCodesEnum.OPTIONAL_AUTHORISATION); //an den einai authnticated den fernei ta results
                }
                return this.appHttpClient.get(environment.endpoints.search.searchresults);
            }),
            map((recentSearches: any) => {
                
                let searches: RecentSearch[] = [];
                recentSearches.forEach(item => {
                    searches.push({
                        id: item.id,
                        searchtext: item.searchtext
                    })
                });
                return searches;
            }),
            tap(recentSearches => {
                
                this._recentSearches.next(recentSearches);
            })
        )
    }

    setRecentSearch(recentSearch: string) {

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
                return this.appHttpClient.post(environment.endpoints.search.searchresults, request);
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
            })
        )
    }
}