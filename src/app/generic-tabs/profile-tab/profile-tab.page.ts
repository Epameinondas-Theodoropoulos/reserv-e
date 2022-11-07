import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationController, IonNav, IonRefresher, IonRouterOutlet, LoadingController, MenuController, ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { of, Subscription } from 'rxjs';
import { switchMap, take } from 'rxjs/operators';
import { AuthService } from 'src/app/auth/auth.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import {enter_leavingAnimation, leaveModalAnimation as leaveAnimation}  from '../../shared/animation';
import {enterModalAnimation as enterAnimation}  from '../../shared/animation';
import { LogariasmosService } from './logariasmos/logariasmos.service';

@Component({
  selector: 'app-profile-tab',
  templateUrl: './profile-tab.page.html',
  styleUrls: ['./profile-tab.page.scss'],
})
export class ProfileTabPage implements OnInit, OnDestroy {

  subs: Subscription[] = [];
  userName: string;

  constructor(
    private modalController: ModalController, 
    private authServiceOld: AuthService,
    // private nav: IonNav,
    private routerOutlet: IonRouterOutlet,
    private animationCtrl: AnimationController,
    private navCtrl: NavController,
    private route: ActivatedRoute,
    private router: Router,
    private loadingCtrl: LoadingController,
    private storage: StorageService,
    private menuCtrl: MenuController,
    private logariasmosService: LogariasmosService
    ) {}

  ngOnInit(): void {
  }

  goLogariasmos(): void {

    // enterAnimation.bind(this);
    // leaveAnimation.bind(this.animationCtrl);
    // const modal = this.modalController.create({
    //   presentingElement: this.routerOutlet.nativeEl,
    //   enterAnimation: enterAnimation.bind(this),
    //   leaveAnimation: leaveAnimation.bind(this),
    //   component: ModalBaseComponent,
    //   componentProps: {
    //     rootPage: LogariasmosComponent
    //   },
    //   keyboardClose: true
    // })
    // .then((modalctrl : HTMLIonModalElement) => {
    //   modalctrl.present();
    // })
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation,
      relativeTo: this.route
    }

    this.navCtrl.navigateForward(['logariasmos'], animations);
  }

  goFavourites(): void {
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation,
      relativeTo: this.route
    }
    this.navCtrl.navigateForward(['favourites'], animations);
  }

  goReviews(): void {
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation,
      relativeTo: this.route
    }
    this.navCtrl.navigateForward(['reviews'], animations);
  }

  goPoints(): void {
    let animations: NavigationOptions = {
      animation: enter_leavingAnimation,
      relativeTo: this.route
    }
    this.navCtrl.navigateForward(['points'], animations);
  }

  ionViewWillEnter(): void {
    //arketa mpakalikos tropos// alla den exw vrei kati allo pros to paron/ an to valw na einai to guard me canLoad
    // this.storage.get('authData').then(authData => {
    //   if(!authData) {
    //     const options: NavigationOptions = {
    //       replaceUrl: true
    //     }
    //     this.navCtrl.navigateForward('/auth', options);
    //   }
    // })
    this.subs.push(this.logariasmosService.fetchUserProperties()
    .subscribe(userProperties => {

      this.userName = userProperties.fullname.firstname + ' ' + userProperties.fullname.lastname;
    }));
    this.menuCtrl.enable(true, 'm1'); 
  }

  logout(): void {
    this.loadingCtrl
    .create({ keyboardClose: true, message: "Αποσύνδεση..." })
    .then(loadingel => {
      loadingel.present();
      this.subs.push(this.authServiceOld.logout().subscribe(resp => {
        loadingel.dismiss();
      }));
    })

  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s?.unsubscribe());
  }

  ionViewWillLeave() {
  }

}
