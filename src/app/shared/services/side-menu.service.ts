import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { AlertController, IonTabButton, LoadingController, ModalController, NavController, Platform, ToastController } from '@ionic/angular';
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { EMPTY, forkJoin, Observable, of, throwError } from "rxjs";
import { catchError, delay, switchMap, take, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { ErrorCodesEnum } from "../models/enums.model";
import { ApplicationHttpClient } from "./base-data.service";
import { ErrorService } from "./error.service";
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import { environment } from "src/environments/environment";
@Injectable({ providedIn: "root" })
export class SideMenuService {

    constructor(
        private authService: AuthService,
        private errorService: ErrorService,
        private httpClient: ApplicationHttpClient,
        private http: HttpClient,
        private toastController: ToastController
    ){}

    fetchNewsLetters(): Observable<boolean> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                return of(true).pipe(delay(2000));
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην εύρεση των επιλογών σας', 'no-user');
                return EMPTY;
            })
        )
    }

    fetchUserId() {
        return this.authService.userId.pipe(take(1));
    }

    fetchUserProperties(): Observable<{ fullname: { firstname: string; lastname: string; }; email: string; }> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                let fullname: Observable<{
                    firstname: string;
                    lastname: string;
                }> = this.authService.fullname;
        
                let email: Observable<string> = this.authService.email;
        
                return forkJoin({
                    fullname: fullname.pipe(take(1)),
                    email: email.pipe(take(1)),
                });
            }),
            catchError(error => {
                return of({ fullname: { firstname: '', lastname: '', }, email: '' });
            })
        );
    }

    saveNewsLetters(newsletters: boolean): Observable<boolean> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                return of(true).pipe(delay(2000));
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην αποθήκευση των επιλογών σας', 'no-user');
                return EMPTY;
            })
        )
    }

    deleteAccount(): Observable<any> {
        return this.authService.userId
        .pipe(
            take(1),
            switchMap((userId: number) => {
                if(!userId) {
                    return throwError(ErrorCodesEnum.UNAUTHORIZED_USER);
                }   

                return of(true).pipe(delay(2000));
            }),
            switchMap(resp => {
                return this.authService.logout();
            }),
            catchError(error => {
                this.errorService.presentFailedAlert('Οουπς', 'Πρόβλημα στην διαγραφή του λογαριασμού', 'no-user');
                return EMPTY;
            })
        )
    }

    sendErrorReport(report: {email: string, fullname: string, description: string}): Observable<{success: boolean}> {
        return this.http.post<{success: boolean}>(environment.officialDomain + environment.endpoints.sideMenu.errorReport.report, report).pipe(
            tap((resp => {
                if (resp.success) {
                    this.presentToast();
                }
            }))
        );      
    }

    async presentToast() {
        const toast = await this.toastController.create({
          message: 'Ευχαριστούμε για το μήνυμα σας!',
          duration: 1500,
          position: 'bottom',
          color: 'success'
        });
    
        await toast.present();
      }

    // .white-space-pre-wrap {
    //     white-space: pre-wrap;
    // }
    
    // .white-space-pre-line {
    //   white-space: pre-line;
    // }

    whatIs(from: string) {
        const text: string = 'Το Reserve είναι.....'
        return of(text).pipe(delay(1000));
    }
    
    howWorks(from: string) {
        const text: string = 'Το Reserve δουλεύει με ενα πολυ απλο τροπο.....'
        return of(text).pipe(delay(1000));
    }

    faq(from: string) {
        const text: string = 'Πως κανεις την κρατηση σου;.....'
        return of(text).pipe(delay(1000));
    }

    termsOfUse(from: string) {
        const text: string = 'Οι οροι χρησης ειναι.....'
        return of(text).pipe(delay(1000));
    }

    privacyPolicy(from: string) {
        const text: string = 'Η πολιτικη απορρητου είναι.....'
        return of(text).pipe(delay(1000));
    }


}