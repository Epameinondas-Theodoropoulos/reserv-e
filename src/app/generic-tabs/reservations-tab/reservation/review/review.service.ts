import { Injectable } from "@angular/core";
import { EMPTY, Observable, of, throwError } from "rxjs";
import { catchError, delay, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { DetailsType } from "src/app/shared/models/DetailsType.model";
import { ErrorCodes } from "src/app/shared/models/enums.model";
import { Review } from "src/app/shared/models/Review.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { ErrorService } from "src/app/shared/services/error.service";
import { environment } from "src/environments/environment";



@Injectable()
export class ReviewService {

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService
    ){}

    sendUserReview(review: Review) {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
                }   

                return this.appHttpClient.post(environment.endpoints.store.userreview, review);
                // return of(true);
            }),
            catchError(err => {
                this.errorService.presentFailedAlert('Πρόβλημα με την αξιολόγηση',err);
                return EMPTY;
            })
        )
    }

    detailTypes: DetailsType[] = [
        {
            "code":1, //number
             "name":"Διασκέδαση", //string
             "description":"mpla mpla blou", //string
        },
        {
            "code":2, //number
            "name":"Εξυπηρέτηση", //string
            "description":"mpla mpla blou", //string
        },
        {
            "code":3, //number
            "name":"Χώρος", //string
            "description":"mpla mpla blou", //string
        }
    ]

    fetchReviewDetailTypes(): Observable<any> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodes.UNAUTHORIZED_USER);
                }   

                // return of(this.detailTypes).pipe(delay(500));
                return this.appHttpClient.get(environment.endpoints.store.appreviewtype);
            }),
            catchError(err => {
                this.errorService.presentFailedAlert('Πρόβλημα με την σελίδα',err);
                return EMPTY;
            })
        )
    }
}