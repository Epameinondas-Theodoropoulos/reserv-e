import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router, ActivatedRoute } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Observable, of } from 'rxjs';
import { take, tap, switchMap } from 'rxjs/operators';
// import { AuthModalPage } from 'src/app/auth-modal/auth-modal.page';
import { AuthModalService } from 'src/app/auth-modal/auth-modal.service';
import { AuthService } from 'src/app/auth/auth.service';
import { enter_leavingAnimation } from 'src/app/shared/animation';
import { StorageService } from 'src/app/shared/services/storage.service';


@Injectable({
  providedIn: 'root'
})

export class StoreStep2Guard implements CanLoad {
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
    
    console.log('Store Step2 Guard')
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
        // return of(isAuthneticated);
        
      }),
      tap(isAuthneticated => {
        // if(isAuthneticated)
        // {
        // //   // An den einai login tote den mporei na paei stin epomeni selida kai tou vgainei o dialogos tou authorisation kai na kanei login
        // //  this.modalCtrl.create({
        // //     component: AuthModalPage
        // // }).then((modalEl: HTMLIonModalElement) => {
        // //       modalEl.onWillDismiss().then(authenticate => {
        // //       debugger;
        // //       if(authenticate.data) {
                
        // //         let animations: NavigationOptions = {
        // //           animation: enter_leavingAnimation,
        // //          }
        // //         this.navCtrl.navigateForward([this.router.url + '/store-step2'], animations);
        // //       } 
        // //     });
        // //     debugger;
        // //     modalEl.present();
        // // })
        // }  
        if(!isAuthneticated) {
          
          const options: NavigationOptions = {
            replaceUrl: true,
          }
          this.storage.set('redirection', {
            page: 'step2',
            url: this.router.url
          });
          this.navCtrl.navigateForward('/auth', options)
        }
      })
    );
  }

}
