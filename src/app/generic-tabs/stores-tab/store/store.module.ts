import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StorePageRoutingModule } from './store-routing.module';

import { StorePage } from './store.page';
import { SharedModule } from 'src/app/shared/shared.module';
import { DealModalPage } from '../../../shared/pages/deal-modal/deal-modal.page';
import { InfoPageModule } from 'src/app/shared/pages/info/info.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StorePageRoutingModule,
    SharedModule,
    InfoPageModule
  ],
  declarations: [StorePage],
  entryComponents: [DealModalPage],
  providers: []
})
export class StorePageModule {}
