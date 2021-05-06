import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationController, IonNav, IonRouterOutlet, ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { of } from 'rxjs';
import { switchMap, take } from 'rxjs/operators';
import { AuthModalService } from 'src/app/auth-modal/auth-modal.service';
import {enter_leavingAnimation, leaveModalAnimation as leaveAnimation}  from '../../shared/animation';
import {enterModalAnimation as enterAnimation}  from '../../shared/animation';

@Component({
  selector: 'app-profile-tab',
  templateUrl: './profile-tab.page.html',
  styleUrls: ['./profile-tab.page.scss'],
})
export class ProfileTabPage implements OnInit {

  level = 0;

  constructor(
    private modalController: ModalController, 
    private authService: AuthModalService,
    // private nav: IonNav,
    private routerOutlet: IonRouterOutlet,
    private animationCtrl: AnimationController,
    private navCtrl: NavController,
    private route: ActivatedRoute,
    private router: Router
    ) {}

  ngOnInit() {



   
  }

  goLogariasmos() {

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

    this.navCtrl.navigateForward(['logariasmos2'], animations);

  }

  logout() {
    this.authService.logout();
    
  }

}
