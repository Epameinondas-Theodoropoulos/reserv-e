import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router, ActivatedRoute, CanDeactivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, CanActivate } from '@angular/router';
import { ModalController, NavController, ToastController } from '@ionic/angular';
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
export class AuthGuard implements CanLoad, CanActivate {
  constructor(
    private authService: AuthService, 
    private router: Router, 
    private modalCtrl: ModalController,
    private activatedRoute: ActivatedRoute,
    private navCtrl: NavController,
    private storage: StorageService,
    private toastCtrl: ToastController,
    ){}
  canLoad(
    route: Route, 
    segments: UrlSegment[],
    ): Observable<boolean> | Promise<boolean> | boolean
  {
    console.log('Auth Guard canLoad')
    return this.storage.get('auth-page').then(authPage => {
      let obs: Observable<boolean>;
      
      //When you click 'Παραλειψη' and you want to go on without logged in. It always return true to let you go to the page
      // Mpainei kai afou kanei login san deutero vima giati thelei na paei sto home apo to auth.page.ts
      if(authPage.page) {
        // εδω το εβαλα γιατι νομιζω γινεται πιο σωστα το autologin
        obs = this.authService.userIsAuthneticated
        .pipe(
          take(1),
          //ftiaxame to autologin , opote prosthetoume thn swtichMap kai kanoume ton elegxo na doume an mporei na kanei autologin
          switchMap(isAuthneticated => {
            console.log(route)
            
            if (isAuthneticated) {
              return of(true)
            } else {
              if (authPage.omission) {
                this.storage.set('auth-page', {page: true, omission: false}); 
                return of(true);
              }
            }
             
            this.showRetryToast();
            return of(false);
            // if(!isAuthneticated) {
            //   
            //   return of(true);
            //   return this.authService.autoLogin('AuthGuard');
            // }
            // else {
    
            //   return of(isAuthneticated);
            // }
            
          })
        );
      } else {
        obs = this.authService.userIsAuthneticated
        .pipe(
          take(1),
          switchMap(isAuthneticated => {
            if(!isAuthneticated) {
               
              return this.authService.autoLogin();
            }
            else {
               
              return of(isAuthneticated);
            }
          }),
          tap(isAuthneticated => {
            console.log(route)
            
            // prwti fora pou den exei xanampei o xristis mpainei edw kai to isAuthenticated einai false profanws
            if(!isAuthneticated) {
              
                this.storage.set('auth-page', {page: true, omission: false}); 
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
          
          return EMPTY;
        })
      }

      return obs.toPromise();
    })

  }

  canActivate(next: ActivatedRouteSnapshot,state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    console.log('Auth Guard canActivate')
    return this.storage.get('auth-page').then(authPage => {
      let obs: Observable<boolean>;
      
      //When you click 'Παραλειψη' and you want to go on without logged in. It always return true to let you go to the page
      // Mpainei kai afou kanei login san deutero vima giati thelei na paei sto home apo to auth.page.ts
      if(authPage.page) {
        // εδω το εβαλα γιατι νομιζω γινεται πιο σωστα το autologin
        obs = this.authService.userIsAuthneticated
        .pipe(
          take(1),
          //ftiaxame to autologin , opote prosthetoume thn swtichMap kai kanoume ton elegxo na doume an mporei na kanei autologin
          switchMap(isAuthneticated => {
            
            if (isAuthneticated) {
              return of(true)
            } else {
              if (authPage.omission) {
                this.storage.set('auth-page', {page: true, omission: false}); 
                return of(true);
              }
            }
             
            this.showRetryToast();
            return of(false);
            // if(!isAuthneticated) {
            //   
            //   return of(true);
            //   return this.authService.autoLogin('AuthGuard');
            // }
            // else {
    
            //   return of(isAuthneticated);
            // }
            
          })
        );
      } else {
        obs = this.authService.userIsAuthneticated
        .pipe(
          take(1),
          switchMap(isAuthneticated => {
            if(!isAuthneticated) {
               
              return this.authService.autoLogin();
            }
            else {
               
              return of(isAuthneticated);
            }
            
          }),
          tap(isAuthneticated => {
            console.log(next)
            
            // prwti fora pou den exei xanampei o xristis mpainei edw kai to isAuthenticated einai false profanws
            if(!isAuthneticated) {
              
                this.storage.set('auth-page', {page: true, omission: false}); 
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
          
          return EMPTY;
        })
      }

      return obs.toPromise();
    })

  }

  async showRetryToast(): Promise<void> {
    const toast = await this.toastCtrl.create({
      message: `Δεν κατάφερε να γίνει σύνδεση στον λογαριασμό σας`,
      duration: 1000,
      color: 'danger'
    })
    await toast.present();
  }

}
