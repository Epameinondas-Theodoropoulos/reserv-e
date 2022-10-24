import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, ActivatedRoute, NavigationEnd } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Observable, of } from 'rxjs';
import { take, tap, switchMap } from 'rxjs/operators';
import { AuthService } from 'src/app/auth/auth.service';
import { StorageService } from 'src/app/shared/services/storage.service';


// to CanLoad trexei prin o kwdikas tou lazi load ginei fetch. To theloume epeidh exoume lazy load 
/// dioti me to CanActivate tha itan lathos. Kai ayto giati me to lazy load tha katevaine o kwdikas
// prin ektelestei to Guard

@Injectable({
  providedIn: 'root',
})
export class ProfileTabGuard implements CanActivate, CanLoad {
  constructor(
      private authServiceOld: AuthService, 
      private router: Router, 
      private navCtrl: NavController,
      private storage: StorageService
      ){}

  canActivate(next: ActivatedRouteSnapshot,state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    console.log('Profile Tab canActivate Guard')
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
    //       this.storage.set('auth-page', {triedAutoLogin: true, omission: false});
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
    //       this.navCtrl.navigateForward('/auth', options);
    //       // this.router.navigateByUrl('/auth', {replaceUrl: true})
    //     }

    //   })
    // )
  }

  canLoad(): Observable<boolean> | Promise<boolean> | boolean {
    console.log('Profile Tab canLoad Guard')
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
        
        return of(isAuthneticated);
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