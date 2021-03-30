import { Component, OnInit } from '@angular/core';
import { AnimationBuilder, IonNav, IonNavLink, ModalController } from '@ionic/angular';
import { leavingAnimation } from '../../../../shared/animation';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
})
export class ChangePasswordComponent implements OnInit {

  level: number = 0;
  leavingAnimation:AnimationBuilder = null;

  constructor(private nav: IonNav,private modalController: ModalController) { }

  ngOnInit() {
    if(this.level > 0 ) {
      this.leavingAnimation = leavingAnimation;
    }
    console.log(this.nav)
    console.log(this.level)
    // debugger;
  }

  close() {
    this.modalController.dismiss();
  }

}
