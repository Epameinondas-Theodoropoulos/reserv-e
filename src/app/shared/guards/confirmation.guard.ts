import { Injectable } from "@angular/core";
import { CanLoad, Router, ActivatedRoute, Route, UrlSegment, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";
import { ModalController, NavController } from "@ionic/angular";
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { Observable, of } from "rxjs";
import { take, switchMap, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { StorageService } from "src/app/shared/services/storage.service";

@Injectable({
    providedIn: 'root'
  })
  
  export class ConfirmationGuard implements CanActivate {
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

        console.log('Confirmation Guard')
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
            // if(!isAuthneticated) {
              
            //   const options: NavigationOptions = {
            //     replaceUrl: true,
            //   }
            //   this.storage.set('redirection', {
            //     page: 'step3',
            //     url: this.router.url
            //   });
            //   this.navCtrl.navigateForward('/auth', options)
            // }
          })
        );

      }

  }