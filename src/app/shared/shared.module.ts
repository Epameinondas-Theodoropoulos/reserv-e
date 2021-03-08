import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalBaseComponent } from './components/modal-base/modal-base.component';
import { IonicModule } from '@ionic/angular';
import { ModalpagePageModule } from './pages/modalpage/modalpage.module';
import { StoresComponent } from './components/stores/stores.component';
import { CalendarPageModule } from './pages/calendar/calendar.module';
@NgModule({
  declarations: [ModalBaseComponent, StoresComponent],
  imports: [
    CommonModule,
    IonicModule,
    ModalpagePageModule,
    CalendarPageModule
    
  ],
  exports: [ModalBaseComponent, StoresComponent]
})
export class SharedModule { }
