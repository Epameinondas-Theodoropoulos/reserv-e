import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalBaseComponent } from './components/modal-base/modal-base.component';
import { IonicModule } from '@ionic/angular';
import { ModalPerioxesPageModule } from './pages/modal-perioxes/modal-perioxes.module';
import { StoresComponent } from '../home/stores-tab/stores/stores.component';
import { CalendarPageModule } from './pages/calendar/calendar.module';



@NgModule({
  declarations: [ModalBaseComponent],
  imports: [
    CommonModule,
    IonicModule,
    ModalPerioxesPageModule,
    CalendarPageModule
  ],
  exports: [ModalBaseComponent]
})
export class SharedModule { }
