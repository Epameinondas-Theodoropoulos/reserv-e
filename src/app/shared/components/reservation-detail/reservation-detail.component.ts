import { Component, Input, OnInit } from '@angular/core';
import { StoreTypeIdEnum } from '../../models/enums.model';
import { Reservations } from '../../models/Reservations.model';
import { BarSeatsInfo, SelectedSeatsInfo } from '../../models/SeatsInfo.model';
import { StoresService } from '../../services/stores.service';

@Component({
  selector: 'app-reservation-detail',
  templateUrl: './reservation-detail.component.html',
  styleUrls: ['./reservation-detail.component.scss'],
})
export class ReservationDetailComponent implements OnInit {

  @Input() reservation: Reservations;
  storeTypeIdEnum = StoreTypeIdEnum;

  constructor(
    private storesService: StoresService
  ) { }

  ngOnInit() {}

  sumPriceForSeats(reservationSeats: SelectedSeatsInfo[]): number {
    let sum: number = 0;
    reservationSeats?.forEach(s => {
      sum = sum + s.minPrice;
    });

    return sum;
  }

  sumPriceForBarSeats(reservationBarSeats: BarSeatsInfo[]): number {
    let sum: number = 0;
    reservationBarSeats?.forEach(s => {
      s.barSeatsInfoDetails.forEach(b => {
        sum = sum + b.minPrice;
      })
    });

    return sum;
  }

}
