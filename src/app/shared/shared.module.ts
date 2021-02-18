import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalBaseComponent } from './components/modal-base/modal-base.component';
import { IonicModule } from '@ionic/angular';
import { ModalpagePageModule } from './pages/modalpage/modalpage.module';
import { StoresComponent } from './components/stores/stores.component';



@NgModule({
  declarations: [ModalBaseComponent, StoresComponent],
  imports: [
    CommonModule,
    IonicModule,
    ModalpagePageModule
  ],
  exports: [ModalBaseComponent, StoresComponent]
})
export class SharedModule { }
