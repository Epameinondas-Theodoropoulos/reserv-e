import { Inject, Injectable } from "@angular/core";
import { BehaviorSubject, of } from "rxjs";
import { delay, map, tap } from "rxjs/operators";
import { Store } from "src/app/shared/models/store.model";
import { StoresService } from "src/app/shared/services/stores.service";

@Injectable()
export class SearchService {
    recentSearches: string[] = ['Mylos', 'Αιγαλερακι', 'Voodoo', 'Δεκαράκι', 'Καφενες'];
    private _recentSearches = new BehaviorSubject<string[]>([]);

    constructor(private storesService: StoresService) {}



    get recentSearchesObs() {
        return this._recentSearches.asObservable();
      }

    searchWithLetters(letters: string, type: string) {
        return of(this.storesService.stores).pipe(
            delay(1000),
            map((stores: Store[]) => {
                const storeData: Store[] = stores.filter(function (store) {
                    if(store.name.toLowerCase().includes(letters.toLowerCase()) && this.count < 4 && store.type === type) {
                        this.count++;
                        return true;
                    }
                    return false;
                }, {count: 0} );
                return storeData;
            })
            );
    }

    searchAllStores(value: string, type: string) {
        return of(this.storesService.stores).pipe(
            delay(1000),
            map((stores: Store[]) => {
                const storeData: Store[] = stores.filter( (store) => {
                    if(store.name.toLowerCase().includes(value.toLowerCase()) && store.type === type) {
                        return true;
                    }
                    return false;
                });
                return storeData;
            })
        );
    }

    recentSearch() {
        return of(this.recentSearches).pipe(
            delay(1000),
            tap(recentSearches => {
                this._recentSearches.next(recentSearches);
            })
        )
    }

    setRecentSearch(recentSearch: string) {
        return of(recentSearch).pipe(
            delay(1000),
            tap(recentSearch => {
                if(!this.recentSearches.includes(recentSearch)) {
                    this.recentSearches.pop();
                    this.recentSearches.unshift(recentSearch);
                    this._recentSearches.next(this.recentSearches);
                }
            })
        );
    }
}