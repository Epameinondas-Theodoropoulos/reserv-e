import { Component, OnInit } from '@angular/core';
import { AnimationController, IonNav, IonRouterOutlet, ModalController } from '@ionic/angular';
import {leaveModalAnimation as leaveAnimation}  from '../shared/animation';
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
  // nextPage = MyprofilePage;

  constructor(
    private modalController: ModalController, 
    // private nav: IonNav,
    private routerOutlet: IonRouterOutlet,
    private animationCtrl: AnimationController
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
    const modal = this.modalController.create({
      presentingElement: this.routerOutlet.nativeEl,
      enterAnimation: enterAnimation.bind(this),
      leaveAnimation: leaveAnimation.bind(this),
      component: ModalBaseComponent,
      componentProps: {
        rootPage: LogariasmosComponent
      },
      keyboardClose: true
    })
    //await modal.present();
    .then((modalctrl : HTMLIonModalElement) => {
      modalctrl.present();
    })
    // const nextSection = LogariasmosComponent;
    // this.nav.push(nextSection, { level: this.level + 1 });
  }

  // goRoot() {
  //   this.nav.popToRoot();
  // }

  close() {
    this.modalController.dismiss();
  }

}
