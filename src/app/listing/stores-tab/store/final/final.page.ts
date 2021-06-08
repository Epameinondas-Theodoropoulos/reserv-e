import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { IonDatetime, ModalController, NavController } from '@ionic/angular';
import { ErrorCodes } from 'src/app/shared/models/enums.model';
import { Reservation } from 'src/app/shared/models/Reservation.model';
import { StorageService } from 'src/app/shared/services/storage.service';
import { FinalService } from './final.service';

@Component({
  selector: 'app-final',
  templateUrl: './final.page.html',
  styleUrls: ['./final.page.scss'],
})
export class FinalPage implements OnInit {

  preReservationDetails;
  loading: boolean;

  constructor(
    private storage: StorageService,
    private navCtrl: NavController
  )  {}

  ngOnInit() {
    this.loading = true;
    this.storage.get('preReservationDetails').then(preReservationDetails => {
      this.preReservationDetails = preReservationDetails;
      this.loading = false;
      this.storage.remove('preReservationDetails');
      this.storage.remove('storeDetails');
    });
  }

  goHome() {
    this.navCtrl.navigateRoot('home');
  }

}
