import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { EMPTY, Observable, throwError } from 'rxjs';
import { catchError, delay, finalize, map, retryWhen, switchMap, take, tap } from 'rxjs/operators';
import { ErrorCodes } from '../shared/models/enums.model';
// import { AuthModalService } from './auth-modal.service';
import { environment } from 'src/environments/environment';
import { AuthService } from './auth.service';
import { AlertController, LoadingController, NavController, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class TokenInterceptor2 implements HttpInterceptor {
  constructor(
    public authService: AuthService,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
    private navCtrl: NavController,
    private router: Router
    ) {}
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if(true) {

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
          debugger;
          console.log('error: ', err)
          this.presentFailedAlert(err.message) //err.error['msg']
          return EMPTY;
        }),
        finalize(() => {
          // debugger;
          // this.loadingCtrl.getTop().then(hasLoading => {
          //   if(hasLoading) {
          //     this.loadingCtrl.dismiss();
          //   }
          // });
        })
      );
    }
    return next.handle(request);
  }


  async showRetryToast(retryCount) {
    const toast = await this.toastCtrl.create({
      message: `Retry: ${retryCount}/3`,
      duration: 1000
    })
    await toast.present();
  }

  async presentFailedAlert(msg) {
    debugger;
    const alert = await this.alertCtrl.create({
      header: 'Ooops',
      message: msg,
      buttons: [
        {
          text: 'OK',
          handler: () => {
            debugger;
            const previous: string = this.router.url.replace('final', 'store-step3')
            this.navCtrl.navigateBack(previous);
          }
        }
        
      ],

    });
    await alert.present();
  }
}

