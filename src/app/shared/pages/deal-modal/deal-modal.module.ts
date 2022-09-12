import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';


import { DealModalPage } from './deal-modal.page';
import { LocalizedDealDatePipe } from '../../pipes/LocalizedDealDatePipe';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
  ],
  declarations: [DealModalPage, LocalizedDealDatePipe],
})
export class DealModalPageModule {}
