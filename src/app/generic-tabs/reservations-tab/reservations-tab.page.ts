import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, MenuController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { forkJoin } from 'rxjs';
import { enter_leavingAnimation } from 'src/app/shared/animation';
import { StoreTypeIdEnum } from 'src/app/shared/models/enums.model';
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
      const allReservations = forkJoin({
        getValidReservations, 
        getCancelReservations
      }).subscribe(reservations => {
        console.log(reservations)
        if(reservations.getValidReservations) {
          this.reservations = reservations.getValidReservations;
        }
        
        if(reservations.getCancelReservations) {
          this.cancelReservations = reservations.getCancelReservations;
        }
        
        this.isLoading = false;
        // this.isCancelLoading = true;
        // this.cancelReservations = null;

        this.loadingCtrl.dismiss();
      },
      error => {
        // this.loadingCtrl.dismiss();
        // an steiloume to deutero throwError
      });
    });
  }

  getIcon(attachmentId: number) {
    return this.storesService.getIcon(attachmentId);
  }

  goToReservation(reservation: Reservations) {
    if(reservation) {
      let animations: NavigationOptions = {
        animation: enter_leavingAnimation,
        // queryParams: {
        //  selectedSegment: this.selectedSegment
        // }
       }

      this.navCtrl.navigateForward(['/', 'home', 'tabs', 'reservations-tab', 'reservation', reservation.id], animations);
 
    }

  }




}
