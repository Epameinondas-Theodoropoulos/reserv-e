import { Injectable } from "@angular/core";
import { CanLoad, Router, ActivatedRoute, Route, UrlSegment } from "@angular/router";
import { ModalController, NavController } from "@ionic/angular";
import { NavigationOptions } from "@ionic/angular/providers/nav-controller";
import { Observable, of } from "rxjs";
import { take, switchMap, tap } from "rxjs/operators";
import { AuthService } from "src/app/auth/auth.service";
import { StorageService } from "src/app/shared/services/storage.service";

@Injectable({
    providedIn: 'root'
  })
  
  export class StoreStep3Guard implements CanLoad {
    constructor(
        private authService: AuthService, 
        private router: Router, 
        private modalCtrl: ModalController,
        private activatedRoute: ActivatedRoute,
        private navCtrl: NavController,
        private storage: StorageService
        ){}
      canLoad(
        route: Route, 
        segments: UrlSegment[],
        ): Observable<boolean> | Promise<boolean> | boolean
      {

        console.log('Store Step3 Guard')
        // return this.storage.get('preReservationDetails').then(preReservationDetails => {
        //     let obs: Observable<boolean>;
        //     if(!preReservationDetails) {
        //         obs = of(false);
        //     }  else {
        //         obs = of(true);
        //     }

        //     return obs.toPromise();
        // }).then(resp => {
        //     if(!resp) {
              
        //         const options: NavigationOptions = {
        //           replaceUrl: true,
        //         }
        //         this.storage.set('redirection', {
        //           page: 'step3',
        //           url: this.router.url
        //         });
        //         this.navCtrl.navigateForward('/auth', options)
        //     }
        // })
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
                page: 'step3',
                url: this.router.url
              });
              this.navCtrl.navigateForward('/auth', options)
            }
          })
        );

      }

  }