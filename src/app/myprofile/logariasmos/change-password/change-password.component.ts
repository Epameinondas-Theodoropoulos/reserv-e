import { Component, OnInit } from '@angular/core';
import { IonNav, IonNavLink } from '@ionic/angular';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
})
export class ChangePasswordComponent implements OnInit {

  level: number;
  constructor(private nav: IonNav) { }

  ngOnInit() {
    console.log(this.nav)
    console.log(this.level)
    // debugger;
  }

}
