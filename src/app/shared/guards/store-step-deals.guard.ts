import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router, ActivatedRoute, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Observable, of } from 'rxjs';
import { take, tap, switchMap } from 'rxjs/operators';
import { AuthService } from 'src/app/auth/auth.service';
import { enter_leavingAnimation } from 'src/app/shared/animation';
import { StorageService } from 'src/app/shared/services/storage.service';


@Injectable({
  providedIn: 'root'
})

export class StoreStepDealsGuard implements CanActivate {
  constructor(
    private authService: AuthService, 
    private router: Router, 
    private modalCtrl: ModalController,
    private activatedRoute: ActivatedRoute,
    private navCtrl: NavController,
    private storage: StorageService
    ){}
    canActivate(
      next: ActivatedRouteSnapshot,
      state: RouterStateSnapshot
    ): Observable<boolean> | Promise<boolean> | boolean
  {
    // debugger;
    console.log('Store Step Deals Guard')
    return this.authService.userIsAuthneticated
    .pipe(
      take(1),
      switchMap(isAuthneticated => {
        if(!isAuthneticated)
        {

          return this.authService.autoLogin();
        }
        else {

          return of(isAuthneticated);
        }
        
      }),
      tap(isAuthneticated => {
        if(!isAuthneticated) {
          
          const options: NavigationOptions = {
            replaceUrl: true,
          }
          this.storage.set('redirection', {
            page: 'step-deals',
            url: this.router.url
          });
          this.navCtrl.navigateRoot('/auth', options)
        }
      })
    );
  }

}
