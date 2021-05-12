import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, ActivatedRoute, NavigationEnd } from '@angular/router';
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
// to CanLoad trexei prin o kwdikas tou lazi load ginei fetch. To theloume epeidh exoume lazy load 
/// dioti me to CanActivate tha itan lathos. Kai ayto giati me to lazy load tha katevaine o kwdikas
// prin ektelestei to Guard
export class ProfileTabGuard implements CanLoad {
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
    
    console.log('Profile Tab Guard')
    return this.authServiceOld.userIsAuthneticated
    .pipe(
      take(1),
      switchMap(isAuthneticated=> {
        debugger;
        if(!isAuthneticated)
        {

          return this.authServiceOld.autoLogin();
        }
        else {

          return of(isAuthneticated);
        }
      }),
      tap(isAuthneticated => {
        // if(!isAuthneticated) {

        //   this.modalCtrl.create({
        //     component: AuthModalPage,
        // }).then((modalEl: HTMLIonModalElement) => {
        //     modalEl.onWillDismiss().then(authenticate => {
        //       debugger;
        //       if(authenticate.data) {
        //         if(this.router.url.includes('listing/tabs')) {
                  
        //           this.router.navigateByUrl('/listing/tabs/profile-tab', {replaceUrl: true});
        //         } else {
        //           this.router.navigateByUrl('/home/tabs/profile-tab', {replaceUrl: true});
        //         }
        //       } else {
        //         this.router.navigateByUrl('/', {replaceUrl: true});
        //       } 
        //     })
          
        //   modalEl.present();
        // })
        
        // }

        // if(isAuthneticated) {
        //   // if(this.router.url.includes('listing/tabs')) {
                  
        //   //   this.router.navigateByUrl('/listing/tabs/profile-tab', {replaceUrl: true});
        //   // } else {
        //   //   this.router.navigateByUrl('/home/tabs/profile-tab', {replaceUrl: true});
        //   // }
        // } 
        if(!isAuthneticated) {
          debugger;
          const options: NavigationOptions = {
            replaceUrl: true
          }
          this.navCtrl.navigateForward('/auth', options)
          // this.router.navigateByUrl('/auth', {replaceUrl: true})
        }

      })
    )
  }

}