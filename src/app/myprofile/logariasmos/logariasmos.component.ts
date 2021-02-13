import { Component, OnInit } from '@angular/core';
import { IonNav, IonNavLink, ModalController } from '@ionic/angular';
import { ChangePasswordComponent } from './change-password/change-password.component';

@Component({
  selector: 'app-logariasmos',
  templateUrl: './logariasmos.component.html',
  styleUrls: ['./logariasmos.component.scss'],
})
export class LogariasmosComponent implements OnInit {

  level: number = 0;
  constructor(private nav: IonNav,
    private modalController: ModalController, ) { }

  ngOnInit() {
    console.log(this.nav)
    console.log(this.level)
    debugger;
  }

  goChangePassword() {
    //Gia na to trexoume me ayton ton tropo bgazoume ton selector apo to html 
    // const nextSection = ChangePasswordComponent;
    const nextSection = LogariasmosComponent;
    this.nav.push(nextSection, { level: this.level + 1 });
  }

  goRoot() {
    this.nav.popToRoot();
  }

  close() {
    this.modalController.dismiss();
  }

}
