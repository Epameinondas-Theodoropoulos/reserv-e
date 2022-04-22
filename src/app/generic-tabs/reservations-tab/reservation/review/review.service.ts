import { Injectable } from "@angular/core";
import { EMPTY, Observable, of, throwError } from "rxjs";
import { catchError, delay, switchMap, take } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { DetailsType } from "src/app/shared/models/DetailsType.model";
import { ErrorCodesEnum } from "src/app/shared/models/enums.model";
import { Review } from "src/app/shared/models/Review.model";
import { ApplicationHttpClient } from "src/app/shared/services/base-data.service";
import { ErrorService } from "src/app/shared/services/error.service";
import { DetailTypes } from "src/app/shared/services/mock-data.service";
import { environment } from "src/environments/environment";

@Injectable()
export class ReviewService {

    constructor(
        private appHttpClient: ApplicationHttpClient,
        private authService: AuthService,
        private errorService: ErrorService
    ){}

    sendUserReview(review: Review): Observable<boolean> {
        console.table(review);
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                // return this.appHttpClient.post(environment.endpoints.store.userreview, review);
                return of(true);
            }),
            catchError(err => {
                this.errorService.presentFailedAlert('Πρόβλημα με την αξιολόγηση', err);
                return EMPTY;
            })
        )
    }

    fetchReviewDetailTypes(): Observable<DetailsType[]> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                return of(DetailTypes).pipe(delay(500));
                // return this.appHttpClient.get(environment.endpoints.store.appreviewtype);
            }),
            catchError(err => {
                this.errorService.presentFailedAlert('Πρόβλημα με την αξιολόγηση',err);
                return EMPTY;
            })
        );
    }
}