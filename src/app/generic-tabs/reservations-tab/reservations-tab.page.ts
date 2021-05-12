import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { StorageService } from 'src/app/shared/services/storage.service';

@Component({
  selector: 'app-reservations-tab',
  templateUrl: './reservations-tab.page.html',
  styleUrls: ['./reservations-tab.page.scss'],
})
export class ReservationsTabPage implements OnInit {

  constructor(
    private storage: StorageService,
    private navCtrl: NavController,
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    debugger;
    //arketa mpakalikos tropos// alla den exw vrei kati allo pros to paron
    this.storage.get('authData').then(authData => {
      if(!authData) {
        const options: NavigationOptions = {
          replaceUrl: true
        }
        this.navCtrl.navigateForward('/auth', options);
      }
    })
  }

}
