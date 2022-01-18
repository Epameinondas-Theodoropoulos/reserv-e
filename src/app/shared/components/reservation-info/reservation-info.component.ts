import { Component, Input, OnInit } from '@angular/core';
import { enter_leavingAnimation } from '../../animation';
import { Reservations } from '../../models/Reservations.model';
import { StoresService } from '../../services/stores.service';
import { NavigationOptions } from '@ionic/angular/providers/nav-controller';
import { NavController } from '@ionic/angular';
import { LiveStagesChoicesEnum, ReservationSegmentEnum, StoreTypeIdEnum } from '../../models/enums.model';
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
  reservationSegmentEnum = ReservationSegmentEnum;
  storeTypeIdEnum = StoreTypeIdEnum;
  liveStagesChoicesEnum = LiveStagesChoicesEnum;

  constructor(
    private storesService: StoresService,
    private navCtrl: NavController
  ) { }

  ngOnInit(): void {
    this.reservations?.forEach(s => {
      console.log(s)
    })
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

}
