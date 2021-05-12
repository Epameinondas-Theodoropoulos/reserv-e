import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router, ActivatedRoute } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Observable, of } from 'rxjs';
import { take, tap, switchMap } from 'rxjs/operators';
import { enter_leavingAnimation } from '../shared/animation';
import { StorageService } from '../shared/services/storage.service';
import { AuthService } from './auth.service';


@Injectable({
  providedIn: 'root'
})
// to CanLoad trexei prin o kwdikas tou lazi load ginei fetch. To theloume epeidh exoume lazy load 
/// dioti me to CanActivate tha itan lathos. Kai ayto giati me to lazy load tha katevaine o kwdikas
// prin ektelestei to Guard
export class AuthGuardOld implements CanLoad {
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
    
    console.log('Auth Guard')
    // if(!this.authService.userIsAuthneticated)
    // {
    //   this.router.navigateByUrl('/auth');
    // }
    // return this.authService.userIsAuthneticated;
    debugger;
    // return this.authService.autoLogin('AuthGuard');

    return this.storage.get('auth-page').then(login => {
      let obs: Observable<boolean>;
      if(login) {
        debugger;
        obs = this.authService.autoLogin('AuthGuard');
      } else {
        obs = this.authService.userIsAuthneticated
        .pipe(
          take(1),
          //ftiaxame to autologin , opote prosthetoume thn swtichMap kai kanoume ton elegxo na doume an mporei na kanei autologin
          switchMap(isAuthneticated => {
            debugger;
            if(!isAuthneticated)
            {
    
              return this.authService.autoLogin();
            }
            else {
    
              return of(isAuthneticated);
            }
            
          }),
          tap(isAuthneticated => {
            if(!isAuthneticated)
            {
                debugger;
                const options: NavigationOptions = {
                  replaceUrl: true
                }
                this.storage.set('auth-page', true); 
                this.navCtrl.navigateForward('/auth', options) //an kanoume ananewsi tin selida enw eimaste sti /auth otan pataei X den kleinei. prepei na patisoume deuteri fora
            }
          })
        );
      }

      return obs.toPromise();
    })

  }

}
