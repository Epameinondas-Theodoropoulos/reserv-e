import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, ActivatedRoute } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Observable, of } from 'rxjs';
import { take, tap, switchMap } from 'rxjs/operators';
import { AuthService } from 'src/app/auth/auth.service';
import { StorageService } from 'src/app/shared/services/storage.service';

@Injectable({
  providedIn: 'root',
})
export class ReservationsTabGuard implements CanActivate, CanLoad {
  constructor(
      private authServiceOld: AuthService,
      private router: Router, 
      private navCtrl: NavController,
      private storage: StorageService
      ){}

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    console.log('Reservations Tab canActivate Guard')
    return this.authServiceOld.isAuthData.pipe(
      switchMap(isAuthData=> {
        return of(isAuthData)
      }),
      tap(isAuthData => {
        if(!isAuthData) {
          
          const options: NavigationOptions = {
            replaceUrl: true
          }
          this.navCtrl.navigateForward('/auth', options);
          this.authServiceOld.undefinedUser();
        }

      })
    )
    // return this.authServiceOld.userIsAuthneticated
    // .pipe(
    //   take(1),
    //   switchMap(isAuthneticated=> {
    //     if(!isAuthneticated)
    //     {

    //       return this.authServiceOld.autoLogin();
    //     }
    //     else {

    //       return of(isAuthneticated);
    //     }
    //   }),
    //   tap(isAuthneticated => {
    //     if(!isAuthneticated) {
          
    //       const options: NavigationOptions = {
    //         replaceUrl: true
    //       }
    //       this.navCtrl.navigateForward('/auth', options)
    //     }

    //   })
    // )
  }

  canLoad(): Observable<boolean> | Promise<boolean> | boolean {
    console.log('Reservations Tab canLoad Guard')
    return this.authServiceOld.userIsAuthneticated
    .pipe(
      take(1),
      switchMap(isAuthneticated=> {
        if(!isAuthneticated)
        {
          this.storage.set('auth-page', {triedAutoLogin: true, omission: false});
          return this.authServiceOld.autoLogin();
        }
        else {
          return of(isAuthneticated);
        }
        // return of(isAuthneticated);
      }),
      tap(isAuthneticated => {
        if(!isAuthneticated) {
          const options: NavigationOptions = {
            replaceUrl: true
          }
          this.navCtrl.navigateForward('/auth', options)
        }

      })
    )
  }

}