import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalBaseComponent } from './components/modal-base/modal-base.component';
import { IonicModule } from '@ionic/angular';
import { ModalPerioxesPageModule } from './pages/modal-perioxes/modal-perioxes.module';
import { StoresComponent } from './components/stores/stores.component';
import { ApplicationHttpClient } from './services/base-data.service';
import { AuthModalPageModule } from '../auth-modal/auth-modal.module';



@NgModule({
  declarations: [ModalBaseComponent, StoresComponent],
  imports: [
    CommonModule,
    IonicModule,
    ModalPerioxesPageModule,
    AuthModalPageModule,

  ],
  exports: [ModalBaseComponent, StoresComponent],
  providers: [ApplicationHttpClient]
})
export class SharedModule { }
