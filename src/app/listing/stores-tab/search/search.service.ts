import { HttpHeaders } from "@angular/common/http";
import { isNgTemplate } from "@angular/compiler";
import { Inject, Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of, throwError } from "rxjs";
import { delay, map, switchMap, take, tap } from "rxjs/operators";
import { AuthModalService } from "src/app/auth-modal/auth-modal.service";
import { ErrorCodes, storeTypeIdEnum } from "src/app/shared/models/enums.model";
import { listingStores } from "src/app/shared/models/listingStores.model";
import { RecentSearch } from "src/app/shared/models/recentSearch.model";
import { Store } from "src/app/shared/models/store.model";
import { ApplicationHttpClient, IRequestOptions } from "src/app/shared/services/base-data.service";
import { StoresService } from "src/app/shared/services/stores.service";
import { environment } from "src/environments/environment";

// const headers_object = new HttpHeaders().set("Authorization", "Bearer " + token);
// const option: IRequestOptions = {
//     headers : headers_object
// }
// sthn efarmogi stin douleia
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

    constructor(private storesService: StoresService, private appHttpClient: ApplicationHttpClient, private authService: AuthModalService) {}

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

    get recentSearchesObs() {
        return this._recentSearches.asObservable();
      }

      //thelw pliroforia idia me aytun pou einai sto listing.
    searchWithLetters(letters: string, storetype: string): Observable<listingStores[]> {
        const request = {
            storeType: storetype,
            letters: letters
        }
        // return this.appHttpClient.post(environment.endpoints.search.searchWithLetters, request)
        return of(this.listingStores).pipe(
            delay(1000),
            map((stores: listingStores[]) => {
                const storeData: listingStores[] = stores.filter(function (store) {
                    if(store.name.toLowerCase().includes(letters.toLowerCase()) && this.count < 4 && store.storeType === storeTypeIdEnum[storetype]) {
                        this.count++;
                        return true;
                    }
                    return false;
                }, {count: 0} );
                return storeData;
            })
        );
    }

    searchAllStores(value: string, type: string): Observable<listingStores[]> {
        debugger;
        // return this.appHttpClient.get(environment.endpoints.search.searchAllStores);
        return of(this.listingStores).pipe(
            delay(1000),
            map((stores: listingStores[]) => {
                const storeData: listingStores[] = stores.filter( (store) => {
                    if(store.name.toLowerCase().includes(value.toLowerCase()) && store.storeType === storeTypeIdEnum[type]) {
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
                    debugger;
                    return throwError(ErrorCodes.OPTIONAL_AUTHORISATION);
                }
                return this.appHttpClient.get(environment.endpoints.search.searchresults);
            }),
            map((recentSearches: any) => {
                debugger;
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
                debugger;
                this._recentSearches.next(recentSearches);
            })
        )
        // return this.appHttpClient.get(environment.endpoints.search.searchresults)
        // .pipe(
        //     map((recentSearches: any) => {
        //         debugger;
        //         let searches: RecentSearch[] = [];
        //         recentSearches.forEach(item => {
        //             searches.push({
        //                 id: item.id,
        //                 searchtext: item.searchtext
        //             })
        //         });
        //         return searches;
        //     }),
        //     tap(recentSearches => {
        //         this._recentSearches.next(recentSearches);
        //     })
        // )
    }

    setRecentSearch(recentSearch: string) {

        return this.authService.userId
        .pipe(
            take(1),
            switchMap(userId => {
                if(!userId) {
                    debugger;
                    return throwError(ErrorCodes.OPTIONAL_AUTHORISATION);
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


        // const request = {
        //     searchtext: recentSearch
        // }
        // return this.appHttpClient.post(environment.endpoints.search.searchresults, request)
        // .pipe(
        //     map((recentSearch: any) => {
        //         let search: RecentSearch = {
        //                 id: recentSearch.id,
        //                 searchtext: recentSearch.searchtext,
                    
        //         };
        //         return search;
        //     }),
        //     tap(recentSearch => {
        //         let newRecentSearches = this._recentSearches.getValue();
        //         newRecentSearches.pop();
        //         newRecentSearches.unshift(recentSearch);
        //         this._recentSearches.next(newRecentSearches);
        //     })
        // );
    }
}