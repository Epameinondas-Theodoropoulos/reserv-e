import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalBaseComponent } from './components/modal-base/modal-base.component';
import { IonicModule } from '@ionic/angular';
import { ModalCitiesPageModule } from './pages/modal-perioxes/modal-cities.module';
import { StoresComponent } from './components/stores/stores.component';
import { ApplicationHttpClient } from './services/base-data.service';
import { DealModalPageModule } from '../listing/stores-tab/store/deal-modal/deal-modal.module';
import { RatingComponent } from './components/rating/rating.component';
import { StoreStepDealsComponent } from './components/store-step-deals/store-step-deals.component';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  declarations: [
    ModalBaseComponent, 
    StoresComponent, 
    RatingComponent,
    StoreStepDealsComponent],
  imports: [
    CommonModule,
    IonicModule,
    ModalCitiesPageModule,
    DealModalPageModule,
    FontAwesomeModule
  ],
  exports: [ModalBaseComponent, StoresComponent, RatingComponent, StoreStepDealsComponent],
  providers: [ApplicationHttpClient]
})
export class SharedModule { }
