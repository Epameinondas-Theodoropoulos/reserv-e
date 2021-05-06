import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { Observable, of } from 'rxjs';
import { take, tap, switchMap } from 'rxjs/operators';
import { AuthModalPage } from 'src/app/auth-modal/auth-modal.page';
import { AuthModalService } from 'src/app/auth-modal/auth-modal.service';

@Injectable({
  providedIn: 'root',
  
})
// to CanLoad trexei prin o kwdikas tou lazi load ginei fetch. To theloume epeidh exoume lazy load 
/// dioti me to CanActivate tha itan lathos. Kai ayto giati me to lazy load tha katevaine o kwdikas
// prin ektelestei to Guard
export class ProfileTabGuard implements CanActivate {
  constructor(
      private authService: AuthModalService, 
      private router: Router, 
      private navCtrl: NavController,
      private modalCtrl: ModalController
      ){}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
    ): Observable<boolean> | Promise<boolean> | boolean
  {
    
    console.log('Profile Tab Guard')
    return this.authService.userIsAuthneticated
    .pipe(
      take(1),
      switchMap(isAuthneticated=> {
        return of(isAuthneticated);
      }),
      tap(isAuthneticated => {
        debugger;
        if(!isAuthneticated) {
          this.modalCtrl.create({
            component: AuthModalPage,
            componentProps: {
                isModal: true
            }
        }).then((modalEl: HTMLIonModalElement) => {
            modalEl.onWillDismiss().then(resp => {
              debugger;
            })
          
          modalEl.present();
        })
        }

      })
    )
  }

}