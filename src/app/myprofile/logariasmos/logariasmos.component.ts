import { Component, OnInit } from '@angular/core';
import { IonNav, IonNavLink } from '@ionic/angular';

@Component({
  selector: 'app-logariasmos',
  templateUrl: './logariasmos.component.html',
  styleUrls: ['./logariasmos.component.scss'],
})
export class LogariasmosComponent implements OnInit {

  level: number;
  constructor(private nav: IonNav) { }

  ngOnInit() {
    console.log(this.nav)
    console.log(this.level)
    // debugger;
  }

  goChangePassword() {
    // const nextSection = LogariasmosComponent;
    // this.nav.push(nextSection, { level: this.level + 1 });
  }

}
