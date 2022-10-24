import { Injectable } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { AuthService } from 'src/app/auth/auth.service';
import { environment } from 'src/environments/environment';
import { StarsClassificationEnum } from '../models/enums.model';
import { ReviewResp } from '../models/Review.model';
import { ApplicationHttpClient } from './base-data.service';
import * as moment from 'moment';
import { ClassificationStars } from '../models/Classification.model';
import { ErrorService } from './error.service';
import { USER_REVIEWS_SPESIFIC_STORE } from './mock-data.service';
import * as _ from 'lodash';
@Injectable()
export class InfoServiceService {

  constructor(
    private authService: AuthService,
    private appHttpClient: ApplicationHttpClient,
    private toastCtrl: ToastController,
    private errorService: ErrorService
  ) { }


    fetchStoreReviews(storeId: number, from: string, page_number: number, page_limit: number, classificationValue: ClassificationStars, onlyWithcomments: boolean): Observable<ReviewResp[]> {
        let URSS = _.cloneDeep(USER_REVIEWS_SPESIFIC_STORE);

        if (classificationValue.value !== StarsClassificationEnum.default) {
            if (classificationValue.value === StarsClassificationEnum.MoreStars) {
                URSS = URSS.sort((a, b) => b.header.averageStars - a.header.averageStars);
            } else {
                URSS = URSS.sort((a, b) => a.header.averageStars - b.header.averageStars);
            }
        }

        

        // this.datasource.slice((page_number * page_limit), (event.first + event.rows));
        let start = page_number === 1 ? 0 : ((page_number - 1) * page_limit)
        let REVIEWS;
        if (URSS.length >= page_number * page_limit) {
            REVIEWS = URSS.slice(start , (page_number * page_limit));
        } else {
            REVIEWS = [];
        }



        return of(REVIEWS).pipe(
        // return this.appHttpClient.post(environment.endpoints.store.reviews, request).pipe(
            map((reviews: ReviewResp[]) => {
                let mappedReviews: ReviewResp[] = [];
                reviews.forEach((review, index) => {
                    let mappedReview: ReviewResp = {
                        header: {
                            comment: index % 2 === 0 ? review.header.comment : null ,
                            storeId: storeId, //prosorona gia na exw gia kathe magazi //review.header.storeId,
                            createdate: this.getUtcOffset(new Date(review.header.createdate)),
                            reservationId: review.header.reservationId,
                            averageStars: review.header.averageStars,
                            firstName: review.header.firstName
                        },
                        detail: review.detail
                    }

                    mappedReviews.push(mappedReview);
                });
                if (onlyWithcomments) {
                    mappedReviews = mappedReviews.filter(ur => ur.header.comment);
                }
                return mappedReviews;
            }),
            catchError(error => {
                from = from.includes('stores-tab') || from.includes('notifications-tab') ? (from.includes('stores-tab') ? 'stores-tab' : 'notifications-tab') : from;
                this.errorService.presentFailedAlertInfo('Οουπς', 'Πρόβλημα στην εύρεση των αξιολογήσεων', from, storeId);
                return of(null);
            })

        );
    }

    // fetchStoreReviewsFiltered(storeId: number, onlyWithcomments: boolean, classificationValue: ClassificationStars, from: string): Observable<ReviewResp[]> {

    //     let filters = [
    //         {
    //             "key": "storeId",
    //             "mark": "=",
    //             "value": storeId.toString()
    //         },

    //     ];

    //     if(onlyWithcomments) {
    //         filters.push(                
    //         {
    //             "key": "comments",
    //             "mark": "<>",
    //             "value": ""
    //         });
    //     }

    //     const sortField = classificationValue.value !== StarsClassificationEnum.default ? "star" : "";
    //     const sortOrder = classificationValue.value === StarsClassificationEnum.MoreStars ? "DESC" : 
    //     classificationValue.value === StarsClassificationEnum.LessStars ? "ASC" : "";

    //     const request = {
    //         "sortField": sortField,
    //         "sortOrder": sortOrder,
    //         "totalRows": "0",
    //         "totalPages": "0",
    //         "requestedPage": "0",
    //         "pageIndex": "0",
    //         "pageSize": "0",
    //         "filter": filters
    //     };
        
    //     return this.appHttpClient.post(environment.endpoints.store.reviews, request)
    //     .pipe(
    //         map((reviews: any) => {
    //             console.log(reviews);
    //             let mappedReviews: ReviewResp[] = [];
    //             if(reviews) {
    //                 reviews.data.forEach((review, index) => {
    //                     let mappedReview: ReviewResp = {
    //                         header: {
    //                             comment: index % 2 === 0 ? review.header.comment : null ,
    //                             storeId: review.header.storeId,
    //                             createdate: this.getUtcOffset(new Date(review.header.createdate)),
    //                             reservationId: review.header.reservationId,
    //                             averageStars: review.header.stars,
    //                             firstName: review.header.firstName
    //                         },
    //                         detail: review.detail
    //                     }
    //                     mappedReviews.push(mappedReview);
    //                 });
    //             }

    //             return mappedReviews;
    //         }),
    //         tap((reviews: ReviewResp[]) => {
            
    //         }),
    //         catchError(error => {
    //             from = from.includes('stores-tab') || from.includes('notifications-tab') ? (from.includes('stores-tab') ? 'stores-tab' : 'notifications-tab') : from;
    //             this.errorService.presentFailedAlertInfo('Οουπς', 'Πρόβλημα στην εύρεση των αξιολογήσεων', from, storeId);
    //             return of(null);
    //             // return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
    //         })
    //     );
    // }

    getUtcOffset(date: Date): Date {
        return moment(date).add(moment(date).utcOffset(),'minutes').toDate();
    }

}
