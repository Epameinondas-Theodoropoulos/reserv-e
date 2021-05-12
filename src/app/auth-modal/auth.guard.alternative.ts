// import { Injectable } from '@angular/core';
// import { CanLoad, Route, UrlSegment, Router, ActivatedRoute } from '@angular/router';
// import { ModalController, NavController } from '@ionic/angular';
// import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
// import { Observable, of } from 'rxjs';
// import { take, tap, switchMap } from 'rxjs/operators';
// import { enter_leavingAnimation } from '../shared/animation';
// import { AuthModalPage } from './auth-modal.page';
// import { AuthModalService } from './auth-modal.service';

// @Injectable({
//   providedIn: 'root'
// })
// // to CanLoad trexei prin o kwdikas tou lazi load ginei fetch. To theloume epeidh exoume lazy load 
// /// dioti me to CanActivate tha itan lathos. Kai ayto giati me to lazy load tha katevaine o kwdikas
// // prin ektelestei to Guard
// export class AuthGuard implements CanLoad {
//   constructor(
//     private authService: AuthModalService, 
//     private router: Router, 
//     private modalCtrl: ModalController,
//     private activatedRoute: ActivatedRoute,
//     private navCtrl: NavController
//     ){}
//   canLoad(
//     route: Route, 
//     segments: UrlSegment[],
//     ): Observable<boolean> | Promise<boolean> | boolean
//   {
    
//     console.log('Auth Guard')
//     // if(!this.authService.userIsAuthneticated)
//     // {
//     //   this.router.navigateByUrl('/auth');
//     // }
//     // return this.authService.userIsAuthneticated;
//     debugger;

//     // return this.authService.userIsAuthneticated
//     // .pipe(
//     //   take(1),
//     //   switchMap(isAuthneticated => {
//     //     if(!isAuthneticated)
//     //     {

//     //      return this.authService.autoLogin('AuthGuard');
         
//     //     }
//     //     return of(true)
//     // })
//     // )

//     return this.authService.userIsAuthneticated
//     .pipe(
//       take(1),
//       //ftiaxame to autologin , opote prosthetoume thn swtichMap kai kanoume ton elegxo na doume an mporei na kanei autologin
//       switchMap(isAuthneticated => {
//         debugger;
//         if(!isAuthneticated)
//         {

//          return this.authService.autoLogin('AuthGuard');
         
//         }
//         else {

//           return of(isAuthneticated);
//         }
        
//       }),
//       tap(isAuthneticated => {
//         debugger;
//         // if(!isAuthneticated)
//         // {
//         //   // An den einai login tote den mporei na paei stin epomeni selida kai tou vgainei o dialogos tou authorisation kai na kanei login
//         //  this.modalCtrl.create({
//         //     component: AuthModalPage
//         // }).then((modalEl: HTMLIonModalElement) => {
//         //       modalEl.onWillDismiss().then(authenticate => {
//         //       debugger;
//         //       if(authenticate.data) {
                
//         //         let animations: NavigationOptions = {
//         //           animation: enter_leavingAnimation,
//         //          }
//         //         this.navCtrl.navigateForward([this.router.url + '/store-step2'], animations);
//         //       } 
//         //     });
//         //     debugger;
//         //     modalEl.present();
//         // })
//         // }
//       })
//     );
//   }

// }
