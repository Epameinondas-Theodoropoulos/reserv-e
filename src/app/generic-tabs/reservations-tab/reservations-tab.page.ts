import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, NavController } from '@ionic/angular';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { forkJoin } from 'rxjs';
import { ConfirmationService } from 'src/app/listing/stores-tab/store/confirmation/confirmation.service';
import { enter_leavingAnimation } from 'src/app/shared/animation';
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

  constructor(
    private storage: StorageService,
    private navCtrl: NavController,
    private reservationsService: ReservationsService,
    private loadingCtrl: LoadingController,
    private storesService: StoresService,
    private router: Router
  ) { }

  ngOnInit() {

  }

  ionViewWillEnter() {
    this.getAllReservations();
    
  }

  // getValidReservations() {
  //   this.isLoading = true;
  //   this.loadingCtrl
  //   .create({ keyboardClose: true })
  //   .then(loadingel => {
  //     loadingel.present();
  //     this.reservationsService.getReservations().subscribe((reservations: any) => {
  //       console.log(reservations)
  //       debugger;
  //       this.reservations = reservations;
  //       this.isLoading = false;
  //       this.isCancelLoading = true;
  //       this.cancelReservations = null;
  //       this.loadingCtrl.dismiss();
  //     })
  //   },
  //   error => {
  //     debugger;
  //   })
  // }

  // getCancelReservations() {
  //   this.isCancelLoading = true;
  //   this.loadingCtrl
  //   .create({ keyboardClose: true })
  //   .then(loadingel => {
  //     loadingel.present();
  //     this.reservationsService.getCanceledReservations().subscribe((cancelReservations: any) => {
  //       console.log(cancelReservations)
  //       debugger;
  //       this.cancelReservations = cancelReservations
  //       this.isCancelLoading = false;
  //       this.isLoading = true;
  //       this.reservations = null;
  //       this.loadingCtrl.dismiss();
  //     },
  //     error => {
  //       debugger;
  //     })
  //   })
  // }

  getAllReservations() {
    this.isLoading = true;
    this.loadingCtrl
    .create({ keyboardClose: true })
    .then(loadingel => {
      loadingel.present();
      let getValidReservations = this.reservationsService.getReservations();
      let getCancelReservations = this.reservationsService.getCanceledReservations();
      const allReservations = forkJoin({
        getValidReservations, 
        getCancelReservations
      }).subscribe(reservations => {
        console.log(reservations)
        debugger;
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
        debugger;
      })

    })
  }

  getIcon(attachmentId: number) {
    return this.storesService.getIcon(attachmentId);
  }

  goToReservation(reservation: Reservations) {
    if(reservation) {
      const reservationDetail = {
        reservation: reservation,
        selectedSegment: this.selectedSegment
      }
      this.storage.set('reservationDetail', reservationDetail).then(() => {
        let animations: NavigationOptions = {
          animation: enter_leavingAnimation,
         }
        debugger;
        const baseUrl = this.router.url.includes('/home/') ? 'home' : 'listing';
        this.navCtrl.navigateForward(['/', baseUrl, 'tabs', 'reservations-tab', 'reservation', reservation.id], animations);
      })
 
    }

  }




}
