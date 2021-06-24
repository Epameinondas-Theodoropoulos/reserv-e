import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalBaseComponent } from './components/modal-base/modal-base.component';
import { IonicModule } from '@ionic/angular';
import { ModalCitiesPageModule } from './pages/modal-perioxes/modal-cities.module';
import { StoresComponent } from './components/stores/stores.component';
import { ApplicationHttpClient } from './services/base-data.service';
import { DealModalPageModule } from '../listing/stores-tab/store/deal-modal/deal-modal.module';



@NgModule({
  declarations: [ModalBaseComponent, StoresComponent],
  imports: [
    CommonModule,
    IonicModule,
    ModalCitiesPageModule,
    DealModalPageModule
  ],
  exports: [ModalBaseComponent, StoresComponent],
  providers: [ApplicationHttpClient]
})
export class SharedModule { }
