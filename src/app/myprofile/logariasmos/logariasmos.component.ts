import { Component, OnInit } from '@angular/core';
import { AnimationBuilder, IonNav, IonNavLink, ModalController } from '@ionic/angular';
import { enteringAnimation, enter_leavingAnimation, leavingAnimation } from 'src/app/shared/animation';
import { ChangePasswordComponent } from './change-password/change-password.component';

@Component({
  selector: 'app-logariasmos',
  templateUrl: './logariasmos.component.html',
  styleUrls: ['./logariasmos.component.scss'],
})
export class LogariasmosComponent implements OnInit {

  level: number = 0;
  leavingAnimation:AnimationBuilder = null;
  constructor(private nav: IonNav,
    private modalController: ModalController, ) { }

  ngOnInit() {
    if(this.level > 0 ) {
      this.leavingAnimation = leavingAnimation;
    }
    console.log(this.nav)
    console.log(this.level)
  }

  goChangePassword() {
    //Gia na to trexoume me ayton ton tropo bgazoume ton selector apo to html 
    // const nextSection = ChangePasswordComponent;
    const nextSection = LogariasmosComponent;
    this.nav.push(nextSection, { level: this.level + 1}, {animationBuilder: enteringAnimation});
  }

  goRoot() {
    console.log(this.level);
    // debugger;
    // this.nav.popToRoot({animationBuilder: leavingAnimation});
    this.nav.pop({animationBuilder: leavingAnimation});
  }

  close() {
    this.modalController.dismiss();
  }

}
