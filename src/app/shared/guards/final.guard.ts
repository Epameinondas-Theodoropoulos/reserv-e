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

export class FinalGuard implements CanActivate {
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
    debugger;
    console.log('Final Guard')
    let storagePromise = this.storage.get('preReservationDetails').then(preReservationDetails => {
        if(!preReservationDetails) {
            this.navCtrl.navigateBack(['/home/tabs/reservations-tab'])
            return false;
        }
        return true;
    });
    debugger;
    return storagePromise;
  }

}
