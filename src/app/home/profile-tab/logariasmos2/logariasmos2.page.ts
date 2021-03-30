import { Component, OnInit } from '@angular/core';
import { AnimationBuilder, AnimationController, IonRouterOutlet, ModalController } from '@ionic/angular';
import { ModalBaseComponent } from '../../../shared/components/modal-base/modal-base.component';
import {leaveModalAnimation as leaveAnimation, leavingAnimation}  from '../../../shared/animation';
import {enterModalAnimation as enterAnimation}  from '../../../shared/animation';
import { ChangePasswordComponent } from './change-password/change-password.component';

@Component({
  selector: 'app-logariasmos2',
  templateUrl: './logariasmos2.page.html',
  styleUrls: ['./logariasmos2.page.scss'],
})
export class Logariasmos2Page implements OnInit {

  level: number = 0;
  leavingAnimation: AnimationBuilder;

  constructor(    
    private modalCtrl: ModalController, 
    private routerOutlet: IonRouterOutlet,
    private animationCtrl: AnimationController //xrisimopoieitai mesa sto bind tou animation
    ) { }

  ngOnInit(  ) {
    this.leavingAnimation = leavingAnimation;
  }

  goChangePassword() {

    // enterAnimation.bind(this);
    // leaveAnimation.bind(this.animationCtrl);
    
    const modal = this.modalCtrl.create({
      presentingElement: this.routerOutlet.nativeEl,
      enterAnimation: enterAnimation.bind(this),
      leaveAnimation: leaveAnimation.bind(this),
      component: ModalBaseComponent,
      componentProps: {
        rootPage: ChangePasswordComponent
      },
      keyboardClose: false
    })

    .then((modalEl : HTMLIonModalElement) => {
      modalEl.present();
    })

  }

}
