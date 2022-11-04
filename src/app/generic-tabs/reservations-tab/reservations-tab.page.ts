import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonInfiniteScroll, LoadingController, MenuController, NavController } from '@ionic/angular';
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

  reservations: Reservations[] = [];
  cancelReservations: Reservations[] = [];
  selectedSegment: string = 'valid';
  isLoading: boolean;
  isCancelLoading: boolean;
  storeTypeIdEnum = StoreTypeIdEnum;
  reservationSegmentEnum = ReservationSegmentEnum;
  subs: Subscription[] = [];
  totalNumberOfCancelReservations: number;
  totalNumberOfValidReservations: number;
  page_number: number = 1;
  page_limit: number = 5;
  page_numberCancel: number = 1;
  page_limitCancel: number = 5;
  @ViewChild(IonInfiniteScroll) infiniteScroll: IonInfiniteScroll;

  constructor(
    private reservationsService: ReservationsService,
    private loadingCtrl: LoadingController,
    private menuCtrl: MenuController,
  ) { }

  ngOnInit(): void {
  }

  ionViewWillEnter(): void {
    this.getAllReservations();
    this.menuCtrl.enable(true, 'm1');    
  }

  getAllReservations(): void {
    this.isLoading = true;
    this.loadingCtrl
    .create({ keyboardClose: true })
    .then(loadingel => {
      loadingel.present();
      this.page_number = 1;
      this.infiniteScroll.disabled = false;
      let getValidReservations = this.reservationsService.getReservations(this.page_number, this.page_limit);
      let getCancelReservations = this.reservationsService.getCanceledReservations(this.page_numberCancel, this.page_limitCancel);
      this.subs.push(forkJoin({
        getValidReservations, 
        getCancelReservations
      }).subscribe(reservations => {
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
        this.page_number++;
        this.isLoading = false;
        loadingel.dismiss();
      },
      error => {
        loadingel.dismiss();
        // an steiloume to deutero throwError
      }));
    });
  }

  doInfinite(event, from: ReservationSegmentEnum): void {
    if (from === ReservationSegmentEnum.VALID) {
      this.getReservations(event);
    } else if (from === ReservationSegmentEnum.CANCEL) {
      this.getCancelReservations(event);
    }
    
  }

  getReservations(event): void {
    this.subs.push(this.reservationsService.getReservations(this.page_number, this.page_limit).subscribe(validReservations => {
      for (let i = 0; i < validReservations.reservations.length; i++) {
        this.reservations.push(validReservations.reservations[i]);
      }

      event.target.complete();

      if (validReservations.reservations.length === 0) {
        event.target.disabled = true;
      }
        
      this.page_number++;
    }));
  }

  getCancelReservations(event): void {
    this.subs.push(this.reservationsService.getCanceledReservations(this.page_numberCancel, this.page_limitCancel).subscribe(cancelReservations => {
      for (let i = 0; i < cancelReservations.reservations.length; i++) {
        this.cancelReservations.push(cancelReservations.reservations[i]);
      }

      event.target.complete();

      if (cancelReservations.reservations.length === 0) {
        event.target.disabled = true;
      }
        
      this.page_number++;
    }));
  }

  ionViewWillLeave(): void {
      this.subs.forEach(s => s.unsubscribe());
  }

}
