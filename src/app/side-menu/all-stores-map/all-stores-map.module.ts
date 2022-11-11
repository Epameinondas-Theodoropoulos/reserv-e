import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { AllStoreMapsPageRoutingModule } from './all-stores-map-routing.module';
import { AllStoresMapPage } from './all-stores-map.page';



@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AllStoreMapsPageRoutingModule
  ],
  declarations: [AllStoresMapPage]
})
export class AllStoresMapModule {}
