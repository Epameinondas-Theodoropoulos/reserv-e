import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonRouterOutlet, ModalController, NavController } from '@ionic/angular';
import { MyprofilePage } from '../myprofile/myprofile.page';
import { ModalBaseComponent } from '../shared/components/modal-base/modal-base.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  constructor(
    private modalController: ModalController,
    private routerOutlet: IonRouterOutlet,
    private router: Router,
    private navCtrl: NavController,
  ) {}

  navigate() {
    this.navCtrl.navigateForward('/myprofile');
    // this.router.navigateByUrl('/myprofile', {})
  }

}
