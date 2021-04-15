import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StorePageRoutingModule } from './store-routing.module';

import { StorePage } from './store.page';
import { CalendarPage } from 'src/app/shared/pages/calendar/calendar.page';
import { SharedModule } from 'src/app/shared/shared.module';
import { DealModalPageModule } from './deal-modal/deal-modal.module';
import { DealModalPage } from './deal-modal/deal-modal.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StorePageRoutingModule,
    SharedModule,
    DealModalPageModule
  ],
  declarations: [StorePage],
  entryComponents: [CalendarPage, DealModalPage]
})
export class StorePageModule {}
