import { Component, OnInit } from '@angular/core';
import { AnimationController, IonNav, IonRouterOutlet, ModalController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import {enter_leavingAnimation, leaveModalAnimation as leaveAnimation}  from '../shared/animation';
import {enterModalAnimation as enterAnimation}  from '../shared/animation';
import { ModalBaseComponent } from '../shared/components/modal-base/modal-base.component';
import { LogariasmosComponent } from './logariasmos/logariasmos.component';

@Component({
  selector: 'app-myprofile',
  templateUrl: './myprofile.page.html',
  styleUrls: ['./myprofile.page.scss'],
})
export class MyprofilePage implements OnInit {

  level = 0;

  constructor(
    private modalController: ModalController, 
    // private nav: IonNav,
    private routerOutlet: IonRouterOutlet,
    private animationCtrl: AnimationController,
    private navCtrl: NavController,
    ) {}

  ngOnInit() {
   
  }

  presentModal() {
    const modal = this.modalController.create({
      presentingElement: this.routerOutlet.nativeEl,
      component: ModalBaseComponent,
      componentProps: {
        rootPage: LogariasmosComponent
      },
      keyboardClose: true
    })
    //await modal.present();
    .then(modalctrl => {
      modalctrl.present();
    })
   
  }

  // goForward() {
  //   this.nav.push(this.nextPage, { level: this.level + 1 });
  // }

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
      animation: enter_leavingAnimation
    }
    // debugger;
    this.navCtrl.navigateForward('/myprofile/logariasmos2', animations);

  }

  close() {
    this.modalController.dismiss();
  }

}
