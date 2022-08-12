import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { enter_leavingAnimation } from '../../animation';
import { Reservations } from '../../models/Reservations.model';
import { StoresService } from '../../services/stores.service';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { IonInfiniteScroll, IonVirtualScroll, NavController } from '@ionic/angular';
import { FloorPlanChoicesEnum, ReservationSegmentEnum, StoreTypeIdEnum } from '../../models/enums.model';
import { SelectedSeatsInfo } from '../../models/SeatsInfo.model';

@Component({
  selector: 'app-reservation-info',
  templateUrl: './reservation-info.component.html',
  styleUrls: ['./reservation-info.component.scss'],
})
export class ReservationInfoComponent implements OnInit {

  @Input() isLoading: boolean;
  @Input() reservations: Reservations[];
  @Input() from: string;
  @Input() totalNumberOfReservations: number;
  reservationSegmentEnum = ReservationSegmentEnum;
  storeTypeIdEnum = StoreTypeIdEnum;
  floorPlanChoicesEnum = FloorPlanChoicesEnum;
  @ViewChild(IonInfiniteScroll) infiniteScroll: IonInfiniteScroll;
  @ViewChild(IonVirtualScroll) virtualScroll: IonVirtualScroll;

  constructor(
    private storesService: StoresService,
    private navCtrl: NavController
  ) { }

  ngOnInit(): void {

  }

  getIcon(attachmentId: number): string {
    return this.storesService.getIcon(attachmentId);
  }

  goToReservation(reservation: Reservations): void {
    if(reservation) {
      let animations: NavigationOptions = {
        animation: enter_leavingAnimation,
       }

      this.navCtrl.navigateForward(['/', 'home', 'tabs', 'reservations-tab', 'reservation', reservation.id], animations);
    }
  }

  sumPriceForSeats(reservationSeats: SelectedSeatsInfo[]): number {
    let sum: number = 0;
    reservationSeats?.forEach(s => {
      sum = sum + s.minPrice;
    });

    return sum;
  }

  loadData(event) {
    console.log('==================loadData====================')
    console.log(event)
    // Using settimeout to simulate api call 
    setTimeout(() => {

      // load more data
      // this.getEmployees()

      //Hide Infinite List Loader on Complete
      event.target.complete();

      //Rerender Virtual Scroll List After Adding New Data
      this.virtualScroll.checkEnd();

      // App logic to determine if all data is loaded
      // and disable the infinite scroll
      if (this.reservations.length === this.totalNumberOfReservations) {
        event.target.disabled = true;
      }
    }, 500);
  }

}
