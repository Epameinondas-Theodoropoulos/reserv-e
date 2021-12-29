import { Injectable } from "@angular/core";
import { Observable, of, throwError } from "rxjs";
import { catchError, map, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { DetailType, ErrorCodes, StoreTypeIdEnum } from "src/app/shared/models/enums.model";
import { ListingStore } from "src/app/shared/models/ListingStore.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { ErrorService } from "src/app/shared/services/error.service";
import { StorePageStoreMock } from "src/app/shared/services/mock-data.service";
import { environment } from "src/environments/environment";

@Injectable({ providedIn: "root" })
export class FavouritesService {
    constructor(
        private authService: AuthService,
        private errorService: ErrorService
    ){}

    getFavouritesStores(): Observable<any> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
                }   

                // return this.appHttpClient.get(environment.endpoints.store.favourite); 
                return of(StorePageStoreMock);
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Προβλημα με την εύρεση των Αγαπημέων σας μαγαζιών','profile-tab/favourites');
                return of(undefined);
            })
        )
    }
}