import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, MenuController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { forkJoin, Subscription } from 'rxjs';
import { ReservationSegmentEnum, StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
import { Reservations } from 'src/app/shared/models/Reservations.model';
import { StorageService } from 'src/app/shared/services/storage.service';
import { StoresService } from 'src/app/shared/services/stores.service';
import { ReservationsService } from './reservations.service'

@Component({
  selector: 'app-reservations-tab',
  templateUrl: './reservations-tab.page.html',
  styleUrls: ['./reservations-tab.page.scss'],
})
export class ReservationsTabPage implements OnInit {

  reservations: Reservations[];
  cancelReservations: Reservations[];
  selectedSegment: string = 'valid';
  isLoading: boolean;
  isCancelLoading: boolean;
  storeTypeIdEnum = StoreTypeIdEnum;
  reservationSegmentEnum = ReservationSegmentEnum;
  subs: Subscription[] = [];
  totalNumberOfCancelReservations: number;
  totalNumberOfValidReservations: number;

  constructor(
    private storage: StorageService,
    private navCtrl: NavController,
    private reservationsService: ReservationsService,
    private loadingCtrl: LoadingController,
    private storesService: StoresService,
    private router: Router,
    private menuCtrl: MenuController,
  ) { }

  ngOnInit() {

  }

  ionViewWillEnter() {
    console.log('ionViewWillEnter reservation-info')
    this.getAllReservations();
    this.menuCtrl.enable(true, 'm1');    
  }

  getAllReservations() {
    this.isLoading = true;
    this.loadingCtrl
    .create({ keyboardClose: true })
    .then(loadingel => {
      loadingel.present();
      let getValidReservations = this.reservationsService.getReservations(this.loadingCtrl);
      let getCancelReservations = this.reservationsService.getCanceledReservations(this.loadingCtrl);
      this.subs.push(forkJoin({
        getValidReservations, 
        getCancelReservations
      }).subscribe(reservations => {
        console.log('-----------------------------getAllReservations-------------------------------')
        this.reservations = [];
        this.cancelReservations = [];
        if(reservations.getValidReservations?.reservations) {
          this.reservations = reservations.getValidReservations.reservations;
          this.totalNumberOfValidReservations = reservations.getValidReservations.totalReservations;
        }
        
        if(reservations.getCancelReservations?.reservations) {
          this.cancelReservations = reservations.getCancelReservations.reservations;
          this.totalNumberOfCancelReservations = reservations.getCancelReservations.totalReservations;
        }
        
        this.isLoading = false;

        loadingel.dismiss();
      },
      error => {
        // this.loadingCtrl.dismiss();
        // an steiloume to deutero throwError
      }));
    });
  }

  ionViewWillLeave(): void {
      this.subs.forEach(s => s.unsubscribe());
  }

}
