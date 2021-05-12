import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, ActivatedRoute } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Observable, of } from 'rxjs';
import { take, tap, switchMap } from 'rxjs/operators';
// import { AuthModalPage } from 'src/app/auth-modal/auth-modal.page';
import { AuthModalService } from 'src/app/auth-modal/auth-modal.service';
import { AuthService } from 'src/app/auth/auth.service';

@Injectable({
  providedIn: 'root',
  
})
export class ReservationsTabGuard implements CanLoad {
  constructor(
      // private authService: AuthModalService, 
      private authServiceOld: AuthService,
      private router: Router, 
      private navCtrl: NavController,
      private modalCtrl: ModalController,
      private activatedRoute: ActivatedRoute,
      ){}

      canLoad(
        route: Route, 
        segments: UrlSegment[],
    ): Observable<boolean> | Promise<boolean> | boolean
  {
    
    console.log('REservations Tab Guard')
    return this.authServiceOld.userIsAuthneticated
    .pipe(
      take(1),
      switchMap(isAuthneticated=> {
        if(!isAuthneticated)
        {

          return this.authServiceOld.autoLogin();
        }
        else {

          return of(isAuthneticated);
        }
      }),
      tap(isAuthneticated => {
        debugger;
        // if(isAuthneticated) {
        // //   this.modalCtrl.create({
        // //     component: AuthModalPage,
        // // }).then((modalEl: HTMLIonModalElement) => {
        // //     modalEl.onWillDismiss().then(authenticate => {
        // //       debugger;
        // //       if(authenticate.data) {

        // //         this.navCtrl.navigateForward(['/home/tabs/reservations-tab']);
        // //       } else {
        // //         this.navCtrl.navigateRoot('home');
        // //       }
        // //     })
          
        // //   modalEl.present();
        // // })
        // } 
        if(!isAuthneticated) {
          debugger;
          const options: NavigationOptions = {
            replaceUrl: true
          }
          this.navCtrl.navigateForward('/auth', options)
        }

      })
    )
  }

}