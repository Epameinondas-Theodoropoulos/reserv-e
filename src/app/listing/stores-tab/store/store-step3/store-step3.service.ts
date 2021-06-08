import { Injectable } from "@angular/core";
import { Observable, of, throwError } from "rxjs";
import { delay, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { Details } from "src/app/shared/models/Details.model";
import { ErrorCodes } from "src/app/shared/models/enums.model";
import { Reservation } from "src/app/shared/models/Reservation.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { environment } from "src/environments/environment";

@Injectable()
export class StoreStep3Service {

    // pointsOffers = {
    //     clubs:,
    //     rakadika: ,
    //     mpozoukia:
    // }

    points = [
        {
            value: 1000,
            label: 'Έκπτωση 10€'
        },
        {
            value: 2000,
            label: 'Έκπτωση 25€'
        },
        {
            value: 3000,
            label: 'Κέρασμα 1 μπκλ'
        },
        {
            value: 4000,
            label: 'Έκπτωση 40%'
        },
    ]


    details: Details = {
        cancelationChangeReservation: "megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....megalo text...megalo text....",
        rulesOfStore: "rulesOfStorerulesOfStorerulesOf....StorerulesOfStorerulesOfStorerulesOfStorerul....esOfStorerulesOfStorerulesOfStorerulesOfStorerulesOfStore"
    }

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService
    ){}

    getPointsOffers(storeType: number): Observable<any> {
        //stelnoume to store type gia na parei tis prosferes analoga an einai rakadiko - mpouzoukia - club
        return of(this.points).pipe(
            delay(200)
        );
    }

    getUserPoints():Observable<any> {
        return of(2200).pipe(delay(200))
    }


    getDetails(companyId: number) { 
        return of(this.details).pipe(
            delay(200)
        );
    }


}