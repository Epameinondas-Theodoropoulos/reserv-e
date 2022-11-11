import { Injectable } from "@angular/core";
import { Observable, of, throwError } from "rxjs";
import { catchError, map, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodesEnum } from "src/app/shared/models/enums.model";
import { ListingStores } from "src/app/shared/models/listingStores.model";
import { ErrorService } from "src/app/shared/services/error.service";
import { SearchListingStores, StorePageStoreMock } from "src/app/shared/services/mock-data.service";
import * as _ from 'lodash';
@Injectable({ providedIn: "root" })
export class FavouritesService {
    constructor(
        private authService: AuthService,
        private errorService: ErrorService
    ){}

    getFavouritesStores(page_number: number, page_limit: number): Observable<ListingStores[]> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   
                let S: ListingStores[] = _.cloneDeep(SearchListingStores);
                // return this.appHttpClient.get(environment.endpoints.store.favourite); 
                let start = page_number === 1 ? 0 : ((page_number - 1) * page_limit)
                let STORES;
                if (page_number > 1 && page_limit >= S.length) {
                    STORES = [];
                } else if (page_limit >= S.length) {
                    STORES = _.cloneDeep(SearchListingStores);
                } else if (S.length >= page_number * page_limit) {
                    STORES = S.slice(start , (page_number * page_limit));
                } else if(S.length < page_number * page_limit) {
                    STORES = S.slice(start-1 < 0 ? 0 : start , S.length);
                } else {
                    STORES = [];
                }

                return of(STORES);
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Προβλημα με την εύρεση των Αγαπημέων σας μαγαζιών','profile-tab/favourites');
                return of(undefined);
            })
        )
    }
}