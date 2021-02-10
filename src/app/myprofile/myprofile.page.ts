import { Component, OnInit } from '@angular/core';
import { IonNav, ModalController } from '@ionic/angular';
import { LogariasmosComponent } from './logariasmos/logariasmos.component';

@Component({
  selector: 'app-myprofile',
  templateUrl: './myprofile.page.html',
  styleUrls: ['./myprofile.page.scss'],
})
export class MyprofilePage implements OnInit {

  level = 0;
  nextPage = MyprofilePage;

  constructor(
    private modalController: ModalController, 
    private nav: IonNav
    ) {}

  ngOnInit() {}

  goForward() {
    this.nav.push(this.nextPage, { level: this.level + 1 });
  }

  goLogariasmos() {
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
