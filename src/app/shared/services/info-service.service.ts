import { Injectable } from '@angular/core';
import { LoadingController, ToastController } from '@ionic/angular';
import { Observable, ObservableLike, of, throwError } from 'rxjs';
import { catchError, map, switchMap, take, tap } from 'rxjs/operators';
import { AuthService } from 'src/app/auth/auth.service';
import { environment } from 'src/environments/environment';
import { ErrorCodesEnum, StarsClassificationEnum } from '../models/enums.model';
import { ReviewReservationResp, ReviewResp } from '../models/Review.model';
import { InfoPageModule } from '../pages/info/info.module';
import { ApplicationHttpClient } from './base-data.service';
import * as moment from 'moment';
import { ClassificationStars } from '../models/Classification.model';
import { ErrorService } from './error.service';
import { USER_REVIEWS_SPESIFIC_STORE } from './mock-data.service';

@Injectable()
export class InfoServiceService {

  constructor(
    private authService: AuthService,
    private appHttpClient: ApplicationHttpClient,
    private toastCtrl: ToastController,
    private errorService: ErrorService
  ) { }


    fetchStoreReviews(companyid: number, from: string): Observable<ReviewResp[]> {

        const request = {
            "sortField": "",
            "sortOrder": "",
            "totalRows": "0",
            "totalPages": "0",
            "requestedPage": "0",
            "pageIndex": "0",
            "pageSize": "0",
            "filter": [
                {
                    "key": "companyid",
                    "mark": "=",
                    "value": companyid.toString()
                }
            ]
        };

        return of(USER_REVIEWS_SPESIFIC_STORE).pipe(
        // return this.appHttpClient.post(environment.endpoints.store.reviews, request).pipe(
            map((reviews: {data: ReviewResp[]}) => {
                let mappedReviews: ReviewResp[] = [];
                reviews.data.forEach((review, index) => {
                    let mappedReview: ReviewResp = {
                        header: {
                            comment: index % 2 === 0 ? review.header.comment : null ,
                            companyid: companyid, //prosorona gia na exw gia kathe magazi //review.header.companyid,
                            createdate: this.getUtcOffset(new Date(review.header.createdate)),
                            reservationid: review.header.reservationid,
                            averageStars: review.header.averageStars
                        },
                        detail: review.detail
                    }
                    mappedReviews.push(mappedReview);
                });
                return mappedReviews;
            }),
            catchError(error => {
                from = from.includes('stores-tab') || from.includes('notifications-tab') ? (from.includes('stores-tab') ? 'stores-tab' : 'notifications-tab') : from;
                this.errorService.presentFailedAlertInfo('Οουπς', 'Πρόβλημα στην εύρεση των αξιολογήσεων', from, companyid);
                return of(null);
            })

        );
    }

    fetchStoreReviewsFiltered(companyid: number, onlyWithcomments: boolean, classificationValue: ClassificationStars, from: string): Observable<ReviewResp[]> {

        let filters = [
            {
                "key": "companyid",
                "mark": "=",
                "value": companyid.toString()
            },

        ];

        if(onlyWithcomments) {
            filters.push(                
            {
                "key": "comments",
                "mark": "<>",
                "value": ""
            });
        }

        const sortField = classificationValue.value !== StarsClassificationEnum.default ? "star" : "";
        const sortOrder = classificationValue.value === StarsClassificationEnum.MoreStars ? "DESC" : 
        classificationValue.value === StarsClassificationEnum.LessStars ? "ASC" : "";

        const request = {
            "sortField": sortField,
            "sortOrder": sortOrder,
            "totalRows": "0",
            "totalPages": "0",
            "requestedPage": "0",
            "pageIndex": "0",
            "pageSize": "0",
            "filter": filters
        };
        
        return this.appHttpClient.post(environment.endpoints.store.reviews, request)
        .pipe(
            map((reviews: any) => {
                console.log(reviews);
                let mappedReviews: ReviewResp[] = [];
                if(reviews) {
                    reviews.data.forEach((review, index) => {
                        let mappedReview: ReviewResp = {
                            header: {
                                comment: index % 2 === 0 ? review.header.comment : null ,
                                companyid: review.header.companyid,
                                createdate: this.getUtcOffset(new Date(review.header.createdate)),
                                reservationid: review.header.reservationid,
                                averageStars: review.header.stars
                            },
                            detail: review.detail
                        }
                        mappedReviews.push(mappedReview);
                    });
                }

                return mappedReviews;
            }),
            tap((reviews: ReviewResp[]) => {
            
            }),
            catchError(error => {
                from = from.includes('stores-tab') || from.includes('notifications-tab') ? (from.includes('stores-tab') ? 'stores-tab' : 'notifications-tab') : from;
                this.errorService.presentFailedAlertInfo('Οουπς', 'Πρόβλημα στην εύρεση των αξιολογήσεων', from, companyid);
                return of(null);
                // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
            })
        );
    }

    getUtcOffset(date: Date): Date {
        return moment(date).add(moment(date).utcOffset(),'minutes').toDate();
    }

    getTerms(companyid: number, from: string): Observable<any> {
        // return this.appHttpClient.get(environment.endpoints.store.terms); //tsekarisma gia to internet kai oti den yparxei san 
        return of('terms')
        .pipe(
            catchError(error => {
                from = from.includes('stores-tab') || from.includes('notifications-tab') ? (from.includes('stores-tab') ? 'stores-tab' : 'notifications-tab') : from;
                this.errorService.presentFailedAlertInfo('Οουπς', 'Πρόβλημα στην εύρεση των όρων', from, companyid);
                return of(null);
                // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
            })
        )
    }
  
}
