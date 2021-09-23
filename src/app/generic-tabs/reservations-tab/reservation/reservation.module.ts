import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ReservationPageRoutingModule } from './reservation-routing.module';

import { ReservationPage } from './reservation.page';
import { DealModalPage } from 'src/app/listing/stores-tab/store/deal-modal/deal-modal.page';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReservationPageRoutingModule,
    SharedModule
  ],
  declarations: [ReservationPage],
  entryComponents: [DealModalPage],
})
export class ReservationPageModule {}
