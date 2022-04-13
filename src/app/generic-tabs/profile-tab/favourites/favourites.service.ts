import { Injectable } from "@angular/core";
import { Observable, of, throwError } from "rxjs";
import { catchError, map, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodesEnum } from "src/app/shared/models/enums.model";
import { ListingStores } from "src/app/shared/models/listingStores.model";
import { ErrorService } from "src/app/shared/services/error.service";
import { SearchListingStores, StorePageStoreMock } from "src/app/shared/services/mock-data.service";

@Injectable({ providedIn: "root" })
export class FavouritesService {
    constructor(
        private authService: AuthService,
        private errorService: ErrorService
    ){}

    getFavouritesStores(): Observable<ListingStores[]> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                // return this.appHttpClient.get(environment.endpoints.store.favourite); 
                return of(SearchListingStores);
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Προβλημα με την εύρεση των Αγαπημέων σας μαγαζιών','profile-tab/favourites');
                return of(undefined);
            })
        )
    }
}