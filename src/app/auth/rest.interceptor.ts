import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { EMPTY, Observable, throwError } from 'rxjs';
import { catchError, delay, finalize, map, retryWhen, switchMap, take, tap } from 'rxjs/operators';
import { ErrorCodesEnum } from '../shared/models/enums.model';
import { environment } from 'src/environments/environment';
import { AuthService } from './auth.service';
import { AlertController, LoadingController, NavController, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { ErrorService } from '../shared/services/error.service';

@Injectable({
  providedIn: 'root'
})
export class RestInterceptor implements HttpInterceptor {
  constructor(
    public authService: AuthService,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
    private navCtrl: NavController,
    private router: Router,
    private errorService: ErrorService
    ) {}
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if(true) {
      console.log("REST INTERECEPTOR: ", request.url);
    // if(request.url.includes(environment.endpoints.store.reservation)) {

      // this.loadingCtrl.getTop().then(hasLoading => {
      //   if(!hasLoading) {
      //     this.loadingCtrl.create({
      //       spinner: 'circular',
      //       translucent: true
      //     }).then(loading => loading.present())
      //   }
      // });
  
      return next.handle(request)
      .pipe(
        retryWhen(err => {
          let retries = 1;
          return err.pipe(
            delay(1000),
            tap(() => {
              this.showRetryToast(retries)
            }),
            map(error => {
              if(retries++ === 3) {
                throw error;
              }
              return error;
            })
          )
        }),
        catchError( err => {
          // 
          console.log('Rest Error: ', err)
          // this.errorService.presentFailedAlert('Οουπς',err.message)//err.error['msg']
          return throwError(ErrorCodesEnum.NO_CONNECTION_ESTABILISHED);
        }),
        finalize(() => {
          // 
          // this.loadingCtrl.getTop().then(hasLoading => {
          //   if(hasLoading) {
          //     this.loadingCtrl.dismiss();
          //   }
          // });
        })
      );
    }
    // return next.handle(request);
  }


  async showRetryToast(retryCount) {
    const toast = await this.toastCtrl.create({
      message: `Προσπάθεια σύνδεσης: ${retryCount}/3`,
      duration: 1000
    })
    await toast.present();
  }

}

