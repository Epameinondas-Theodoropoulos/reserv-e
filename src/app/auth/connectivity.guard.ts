import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router, ActivatedRoute, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { Observable, of } from 'rxjs';
import { take, tap, switchMap } from 'rxjs/operators';
import { enter_leavingAnimation } from '../shared/animation';
import { ConnectionService } from '../shared/services/connection.service';
import { StorageService } from '../shared/services/storage.service';
import { AuthService } from './auth.service';


@Injectable({
  providedIn: 'root'
})

//It's called when the suer want to go to /home and to /listing
export class ConnectivityGuard implements CanActivate {
  constructor(
    private authService: AuthService, 
    private router: Router, 
    private modalCtrl: ModalController,
    private activatedRoute: ActivatedRoute,
    private navCtrl: NavController,
    private storage: StorageService,
    private connectionService: ConnectionService,

    ){}
    canActivate(
        next: ActivatedRouteSnapshot,
        state: RouterStateSnapshot
    ): Observable<boolean> | Promise<boolean> | boolean
  {
    debugger;
    return this.connectionService.isConnected();

  }

}
