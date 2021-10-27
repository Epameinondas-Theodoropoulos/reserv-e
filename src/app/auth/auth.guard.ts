import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router, ActivatedRoute } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { EMPTY, Observable, of } from 'rxjs';
import { take, tap, switchMap, catchError } from 'rxjs/operators';
import { enter_leavingAnimation } from '../shared/animation';
import { StorageService } from '../shared/services/storage.service';
import { AuthService } from './auth.service';


@Injectable({
  providedIn: 'root'
})
// to CanLoad trexei prin o kwdikas tou lazi load ginei fetch. To theloume epeidh exoume lazy load 
/// dioti me to CanActivate tha itan lathos. Kai ayto giati me to lazy load tha katevaine o kwdikas
// prin ektelestei to Guard

//It's called when the suer want to go to /home
export class AuthGuard implements CanLoad {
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
    // return this.authService.autoLogin('AuthGuard');

    return this.storage.get('auth-page').then(login => {
      let obs: Observable<boolean>;
      // 
      //When you click 'Παραλειψη' and you want to go on without logged in. It always return true to let you go to the page
      if(login) {
        // εδω το εβαλα γιατι νομιζω γινεται πιο σωστα το autologin
        obs = this.authService.userIsAuthneticated
        .pipe(
          take(1),
          //ftiaxame to autologin , opote prosthetoume thn swtichMap kai kanoume ton elegxo na doume an mporei na kanei autologin
          switchMap(isAuthneticated => {
            if(!isAuthneticated)
            {
              return this.authService.autoLogin('AuthGuard');
            }
            else {
    
              return of(isAuthneticated);
            }
            
          })
        );
        // εδω το εβαλα γιατι νομιζω γινεται πιο σωστα το autologin

        // obs = this.authService.autoLogin('AuthGuard');
      } else {
        obs = this.authService.userIsAuthneticated
        .pipe(
          take(1),
          //ftiaxame to autologin , opote prosthetoume thn swtichMap kai kanoume ton elegxo na doume an mporei na kanei autologin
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
            if(!isAuthneticated)
            {

                this.storage.set('auth-page', true); 
                if(!this.router.url.includes('/auth')) {
                  const options: NavigationOptions = {
                    replaceUrl: true
                  }
                  this.navCtrl.navigateForward('/auth', options);
                } 
                
            }
          })
        ),
        catchError(err => {
          
          // return of(false);
          return EMPTY;
        })
      }

      return obs.toPromise();
    })

  }

}
