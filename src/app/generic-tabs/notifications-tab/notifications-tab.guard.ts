import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, ActivatedRoute, NavigationEnd } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Observable, of } from 'rxjs';
import { take, tap, switchMap } from 'rxjs/operators';
// import { AuthModalPage } from 'src/app/auth-modal/auth-modal.page';
import { AuthService } from 'src/app/auth/auth.service';
import { StorageService } from 'src/app/shared/services/storage.service';

@Injectable({
  providedIn: 'root',
})
export class NotificationsTabGuard implements CanLoad {
  constructor(
      private authServiceOld: AuthService, 
      private navCtrl: NavController,
      private storage: StorageService
      ){}

      canLoad(
        
    ): Observable<boolean> | Promise<boolean> | boolean
  {
    
    console.log('Notifications Tab Guard')
    return this.authServiceOld.userIsAuthneticated
    .pipe(
      take(1),
      switchMap(isAuthneticated=> {
        // if(!isAuthneticated)
        // {

        //   return this.authServiceOld.autoLogin();
        // }
        // else {

        //   return of(isAuthneticated);
        // }
        this.storage.set('auth-page', {triedAutoLogin: true, omission: true}); 
        return of(true);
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