import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalBaseComponent } from './components/modal-base/modal-base.component';
import { IonicModule } from '@ionic/angular';
import { ModalCitiesPageModule } from './pages/modal-perioxes/modal-cities.module';
import { StoresComponent } from './components/stores/stores.component';
import { ApplicationHttpClient } from './services/base-data.service';
import { DealModalPageModule } from '../listing/stores-tab/store/deal-modal/deal-modal.module';
import { RatingComponent } from './components/rating/rating.component';



@NgModule({
  declarations: [ModalBaseComponent, StoresComponent, RatingComponent],
  imports: [
    CommonModule,
    IonicModule,
    ModalCitiesPageModule,
    DealModalPageModule
  ],
  exports: [ModalBaseComponent, StoresComponent, RatingComponent],
  providers: [ApplicationHttpClient]
})
export class SharedModule { }
